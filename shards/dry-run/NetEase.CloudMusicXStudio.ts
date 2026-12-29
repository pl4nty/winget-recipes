export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://xstudio-singer.xiaoice.com/version/update',
		path: 'latest.name',
	},
	urls: [
		'https://d2.music.126.net/dmusic/xstudio-public/online/production/43/XStudio_Singer_{version}_Windows_x86_64_production_43.exe',
	],
});
