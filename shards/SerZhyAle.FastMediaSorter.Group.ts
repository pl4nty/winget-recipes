function fastMediaSorter(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'SerZhyAle',
			repo: 'FastMediaSorter_Lite',
		},
		urls: [
			`https://github.com/SerZhyAle/FastMediaSorter_Lite/releases/download/v{version}/FastMediaSorter-{version}-windows-x64-${file}setup.exe`,
		],
	});
}

export default {
	'SerZhyAle.FastMediaSorter': fastMediaSorter(''),
	'SerZhyAle.FastMediaSorter.Server': fastMediaSorter('server-'),
};
