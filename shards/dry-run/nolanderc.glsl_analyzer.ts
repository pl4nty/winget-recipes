export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nolanderc',
		repo: 'glsl_analyzer',
	},
	urls: [
		'https://github.com/nolanderc/glsl_analyzer/releases/download/v{version}/x86_64-windows.zip',
		'https://github.com/nolanderc/glsl_analyzer/releases/download/v{version}/aarch64-windows.zip',
	],
});
