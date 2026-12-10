export type BrowserPrerequisiteStatus = "pass" | "warn" | "fail";

export interface BrowserPrerequisiteCheck {
  id: string;
  status: BrowserPrerequisiteStatus;
  message: string;
}

export interface BrowserExtensionState {
  state: "enabled" | "disabled" | "unknown";
  version?: string;
  rpcVersion?: number;
  protocolRange?: string;
  protocolMetadataInvalid?: boolean;
}

export interface BrowserExtensionInstallUrls {
  chromeWebStore?: string;
}

export function diagnoseInstalledExtensions(
  extensionId: string,
  extensionInstallUrls?: BrowserExtensionInstallUrls,
): Promise<{ checks: BrowserPrerequisiteCheck[]; states: BrowserExtensionState[] }>;

export function classifyInstalledExtensionChecks(
  states: BrowserExtensionState[],
  browserStatus: BrowserPrerequisiteStatus,
  extensionInstallUrls?: BrowserExtensionInstallUrls,
): BrowserPrerequisiteCheck[];

export function classifyExtensionInstallations(
  states: BrowserExtensionState[],
  browserStatus: BrowserPrerequisiteStatus,
  extensionInstallUrls?: BrowserExtensionInstallUrls,
): BrowserPrerequisiteCheck;

export function classifyExtensionVersions(
  states: BrowserExtensionState[],
): BrowserPrerequisiteCheck;

export function classifyExtensionRpcVersions(
  states: BrowserExtensionState[],
): BrowserPrerequisiteCheck;

export function firstIncompatibleExtensionProtocolRange(
  states: BrowserExtensionState[],
  pluginRange: string,
): string | undefined;

export function allEnabledExtensionsSupportProtocolRange(
  states: BrowserExtensionState[],
  pluginRange: string,
): boolean;

export function readExtensionStates(
  profileRoots: string[],
  extensionId: string,
): Promise<BrowserExtensionState[]>;
