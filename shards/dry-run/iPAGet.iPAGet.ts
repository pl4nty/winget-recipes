export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ipaget',
		repo: 'ipaget',
	},
	urls: [
		'https://github.com/ipaget/ipaget/releases/download/v{version}/iPAGet_{version}_windows-x64.msi',
		'https://github.com/ipaget/ipaget/releases/download/v{version}/iPAGet_{version}_windows-x86.msi',
		'https://github.com/ipaget/ipaget/releases/download/v{version}/iPAGet_{version}_windows-x64-setup.exe',
		'https://github.com/ipaget/ipaget/releases/download/v{version}/iPAGet_{version}_windows-x86-setup.exe',
	],
});
