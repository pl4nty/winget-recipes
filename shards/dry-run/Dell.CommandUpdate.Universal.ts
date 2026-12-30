import { latestDellComponent } from '../../scripts/shards-lib/Dell';

export default defineShard({
	strategy: async () => {
		const { version, path } = await latestDellComponent(
			'107174',
			/Dell-Command-Update-Windows-Universal-Application_[^_]+_WIN64_/,
		);

		return { version, data: { path } };
	},
	urls: ['https://dl.dell.com/{data.path}'],
});
