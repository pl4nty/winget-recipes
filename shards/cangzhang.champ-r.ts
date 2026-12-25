export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cangzhang',
		repo: 'ChampR',
		method: 'api-sort',
		tagRegex: /(?<=^v?\d+\.\d+\.\d+)(?:-fix)?$/,
	},
});
