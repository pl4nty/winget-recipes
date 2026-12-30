import { latestDellComponent } from '../scripts/shards-lib/Dell';

export default defineShard({
	strategy: async () => {
		// 114796 is Dell Command | Configure's x64 component ID. Dell also ships an ARM64 build
		// (component 113783, WINARM64), but komac classifies that exe as portable, so it is left out.
		const { version, path } = await latestDellComponent(
			'114796',
			/Dell-Command-Configure-Application_[^_]+_WIN64_/,
		);

		return { version, data: { path } };
	},
	urls: ['https://dl.dell.com/{data.path}'],
});
