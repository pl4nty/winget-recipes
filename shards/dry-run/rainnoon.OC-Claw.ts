export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rainnoon',
		repo: 'oc-claw',
	},
	urls: [
		'https://github.com/rainnoon/oc-claw/releases/download/v{version}/oc-claw_{version}_x64-setup.exe',
	],
});
