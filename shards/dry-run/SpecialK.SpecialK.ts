export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://sk-data.special-k.info/repository.json',
		path: 'Main.Versions.0.Name',
	},
	urls: ['https://sk-data.special-k.info/repository/SpecialK_{version}.exe'],
});
