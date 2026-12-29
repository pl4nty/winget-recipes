export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XueshiQiao',
		repo: 'PastePaw',
	},
	urls: [
		'https://github.com/XueshiQiao/PastePaw/releases/download/v{version}/PastePaw_{version}_x64-setup.exe',
		'https://github.com/XueshiQiao/PastePaw/releases/download/v{version}/PastePaw_{version}_arm64-setup.exe',
	],
});
