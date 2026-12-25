export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-pencil',
		repo: 'open-pencil',
	},
	urls: [
		'https://github.com/open-pencil/open-pencil/releases/download/v{version}/OpenPencil_{version}_x64-setup.exe',
		'https://github.com/open-pencil/open-pencil/releases/download/v{version}/OpenPencil_{version}_arm64-setup.exe',
		'https://github.com/open-pencil/open-pencil/releases/download/v{version}/OpenPencil_{version}_x64_en-US.msi',
		'https://github.com/open-pencil/open-pencil/releases/download/v{version}/OpenPencil_{version}_arm64_en-US.msi',
	],
});
