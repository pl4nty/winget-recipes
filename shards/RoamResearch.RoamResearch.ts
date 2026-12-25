export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://roam-electron-deploy.s3.us-east-2.amazonaws.com/latest.yml',
	},
});
