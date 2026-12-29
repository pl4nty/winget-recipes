export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'morfredus',
		repo: 'ant-renamer-qt',
	},
	urls: [
		'https://github.com/morfredus/ant-renamer-qt/releases/download/v{version}/AntRenamerQt-{version}-win64-setup.exe',
	],
});
