export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eLh0m3r0',
		repo: 'db-mastermind',
	},
	urls: [
		'https://github.com/eLh0m3r0/db-mastermind/releases/download/v{version}/DB-Mastermind-{version}-win-x64-setup.exe',
		'https://github.com/eLh0m3r0/db-mastermind/releases/download/v{version}/DB-Mastermind-{version}-win-x64.msi',
		'https://github.com/eLh0m3r0/db-mastermind/releases/download/v{version}/DB-Mastermind-{version}-win-arm64-setup.exe',
	],
});
