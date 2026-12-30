import { newestRelease } from '../../scripts/shards-lib/newestRelease';

export default defineShard({
	strategy: async () => {
		const { version, data } = await newestRelease({
			owner: 'herdrdev',
			repo: 'herdr',
			asset: /^herdr-windows-x86_64\.zip$/,
			version: { tag: /^(preview-\d{4}-\d\d-\d\d-[\da-f]+)$/ },
		});
		const cargo = await Anthelion.ky(
			`https://raw.githubusercontent.com/herdrdev/herdr/${version}/Cargo.toml`,
		).text();
		const {
			groups: [base],
		} = Anthelion.match(cargo, /^version = "([^"]+)"/m, 'No version in Cargo.toml');

		return { version: `${base}-${version.replace('-', '.')}`, data };
	},
	urls: ({ data: { urls } }) => urls,
});
