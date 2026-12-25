export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://flownew.s3.ap-northeast-2.amazonaws.com/latest.yml',
	},
});
