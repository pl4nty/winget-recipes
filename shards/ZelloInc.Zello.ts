export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://zello-apps-public.s3.amazonaws.com/releases/dispatch/latest.yml',
	},
});
