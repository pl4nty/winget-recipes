export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pingdotgg',
		repo: 'ts-rust',
	},
	urls: [
		'https://github.com/pingdotgg/ts-rust/releases/download/v{version}/tsc-rs-{version}-win32-x64.zip',
		'https://github.com/pingdotgg/ts-rust/releases/download/v{version}/tsc-rs-{version}-win32-arm64.zip',
	],
});
