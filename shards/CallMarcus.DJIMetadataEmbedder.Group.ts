export default {
	'CallMarcus.DJIMetadataEmbedder': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'CallMarcus',
			repo: 'dji-drone-metadata-embedder',
		},
		urls: [
			'https://github.com/CallMarcus/dji-drone-metadata-embedder/releases/download/{github.rawTag}/dji-embed.exe',
		],
	}),
	'CallMarcus.DJIMetadataEmbedder.Desktop': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'CallMarcus',
			repo: 'dji-drone-metadata-embedder',
		},
		urls: [
			'https://github.com/CallMarcus/dji-drone-metadata-embedder/releases/download/{github.rawTag}/dji-metadata-embedder-setup-{version}.exe',
		],
	}),
};
