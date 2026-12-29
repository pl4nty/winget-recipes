export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NijG',
		repo: 'bananaconn',
	},
	urls: [
		'https://github.com/NijG/bananaconn/releases/download/v{version}/BananaConn_{version}_x64-setup.exe',
		'https://github.com/NijG/bananaconn/releases/download/v{version}/BananaConn_{version}_x64_en-US.msi',
	],
});
