export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mutagen-Modding',
		repo: 'Spriggit',
	},
	urls: ['https://github.com/Mutagen-Modding/Spriggit/releases/download/{version}/SpriggitCLI.zip'],
});
