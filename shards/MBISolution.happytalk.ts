export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://happytalk-desktop.s3.ap-northeast-2.amazonaws.com/windows/production/latest.yml',
		path: 'version',
	},
	urls: ['https://happytalk.io/desktop_app/download/windows'],
	replace: true,
});
