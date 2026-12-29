export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://s3-eu-central-1.amazonaws.com/repository.nuclino.com/win/stable.yml',
	},
});
