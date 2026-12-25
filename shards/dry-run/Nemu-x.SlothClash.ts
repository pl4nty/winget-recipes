export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nemu-x',
		repo: 'SlothClash',
	},
	urls: [
		'https://github.com/Nemu-x/SlothClash/releases/download/v{version}/SlothClash-windows-amd64-installer.exe',
		'https://github.com/Nemu-x/SlothClash/releases/download/v{version}/SlothClash-windows-arm64-installer.exe',
	],
});
