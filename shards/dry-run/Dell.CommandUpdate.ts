import { latestDellComponent } from '../../scripts/shards-lib/Dell';

export default defineShard({
	strategy: async () => {
		const { version, path } = await latestDellComponent(
			'23400',
			/Dell-Command-Update-(?:for-Win32|Application)_[^_]+_WIN64_/,
		);

		return { version, data: { path } };
	},
	urls: ['https://downloads.dell.com/{data.path}'],
});
