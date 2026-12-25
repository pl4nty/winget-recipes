export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Buktal',
		repo: 'cc-one',
	},
	urls: [
		'https://github.com/Buktal/cc-one/releases/download/v{version}/CC.One_{version}_x64-setup.exe',
		'https://github.com/Buktal/cc-one/releases/download/v{version}/CC.One_{version}_x64_en-US.msi',
	],
});
