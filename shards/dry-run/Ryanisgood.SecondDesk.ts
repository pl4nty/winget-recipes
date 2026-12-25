export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ryanisgood',
		repo: 'SecondDesk',
	},
	urls: [
		'https://github.com/Ryanisgood/SecondDesk/releases/download/v{version}/SecondDesk-v{version}-Windows-Setup.exe',
		'https://github.com/Ryanisgood/SecondDesk/releases/download/v{version}/SecondDesk-v{version}-Windows.msi',
	],
});
