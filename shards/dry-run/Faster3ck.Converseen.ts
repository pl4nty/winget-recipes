export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Faster3ck',
		repo: 'Converseen',
	},
	urls: [
		'https://github.com/Faster3ck/Converseen/releases/download/v{version}/converseen-{version}-1-win32-portable.zip',
		'https://github.com/Faster3ck/Converseen/releases/download/v{version}/converseen-{version}-1-win64-portable.zip',
		'https://github.com/Faster3ck/Converseen/releases/download/v{version}/Converseen-{version}-1-win64-setup.msi',
	],
});
