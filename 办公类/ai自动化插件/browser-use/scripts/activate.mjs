#!/usr/bin/env node
// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
    ACTIVATION_OUTCOMES,
    runActivationCli,
    runSessionStartActivation,
    verifyBrowserConnection,
    waitForBrowserConnection,
} from "./nativeMessagingRegistration.mjs";

const args = process.argv.slice(2);
const sessionStart = args.length === 1 && args[0] === "--session-start";
if (sessionStart) {
    const outcome = await runSessionStartActivation();
    if (shouldVerifyConnection(outcome)) {
        await waitForBrowserConnection();
    }
    process.exitCode = 0;
} else {
    const outcome = await runActivationCli(args);
    if (shouldVerifyConnection(outcome)) {
        await waitForBrowserConnection();
        try {
            const { runDoctorCli } = await import("./doctor.mjs");
            const report = await runDoctorCli([]);
            const available = await verifyBrowserConnection();
            if (available && report.status !== "fail") {
                console.log("Browser runtime connected with a compatible RPC version.");
                console.log("Browser activation verified. Browser is available.");
            } else {
                console.error(
                    "[copilot-browser] Browser verification failed. Browser registration remains installed.",
                );
                console.error(
                    available
                        ? "Follow the diagnostics above to complete Browser setup."
                        : "No compatible Browser connection was confirmed. Follow the diagnostics above and open Chrome or Edge with the matching extension enabled.",
                );
                process.exitCode = 1;
            }
        } catch (error) {
            console.error(
                "[copilot-browser] Browser verification could not complete. Browser registration remains installed. Reinstall the plugin and run /browser-use:doctor.",
            );
            throw error;
        }
    }
}

function shouldVerifyConnection(outcome) {
    return outcome && outcome.status !== ACTIVATION_OUTCOMES.REPAIR_REQUIRED;
}
