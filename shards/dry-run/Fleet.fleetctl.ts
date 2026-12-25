export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fleetdm',
		repo: 'fleet',
		tagRegex: /^fleet-v/,
	},
	urls: [
		'https://github.com/fleetdm/fleet/releases/download/{github.rawTag}/fleetctl_v{version}_windows_amd64.zip',
		'https://github.com/fleetdm/fleet/releases/download/{github.rawTag}/fleetctl_v{version}_windows_arm64.zip',
	],
});
