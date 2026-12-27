export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.terabox.com/api/getsyscfg?clienttype=0&language_type=&cfg_category_keys=[]&version=0',
		regex: /PCTeraBox\\?\/Terabox_(\d+\.\d+\.\d+)\.(?<build>\d+)\.exe/i,
	},
	urls: [
		'https://data.nephobox.com/issue/terabox/PCTeraBox/Terabox_{version}.{captures.build}.exe',
	],
});
