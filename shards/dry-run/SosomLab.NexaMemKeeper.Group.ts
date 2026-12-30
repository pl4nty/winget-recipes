function nexaMemKeeper(file: string, extension: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'SosomLab',
			repo: 'nexa-memkeeper',
		},
		urls: [
			`https://github.com/SosomLab/nexa-memkeeper/releases/download/{version}/NexaMemKeeper-{version}-${file}.${extension}`,
		],
	});
}

export default {
	'SosomLab.NexaMemKeeper': nexaMemKeeper('setup', 'exe'),
	'SosomLab.NexaMemKeeper.Portable': nexaMemKeeper('portable', 'zip'),
};
