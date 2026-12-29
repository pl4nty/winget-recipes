function cindy(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'makecindy',
			repo: 'cindy',
		},
		urls: [
			`https://github.com/makecindy/cindy/releases/download/v{version}/cindy-{version}-win32-x64-${file}.exe`,
		],
	});
}

export default {
	'Cindy.Cindy': cindy('global'),
	'Cindy.Cindy.CN': cindy('cn'),
};
