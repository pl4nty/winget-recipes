export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'InvisibleManVPN',
		repo: 'InvisibleMan-XRayClient',
	},
	urls: [
		'https://github.com/InvisibleManVPN/InvisibleMan-XRayClient/releases/download/{github.rawTag}/InvisibleManXRay-x86.zip',
		'https://github.com/InvisibleManVPN/InvisibleMan-XRayClient/releases/download/{github.rawTag}/InvisibleManXRay-x64.zip',
	],
});
