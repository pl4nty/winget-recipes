export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitee.com/api/v5/repos/vo-soft/vic-diary-release/releases/latest',
		path: 'tag_name',
	},
	urls: [
		'https://gitee.com/vo-soft/vic-diary-release/releases/download/latest/vic-diary-{version}-setup.exe',
	],
});
