export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gitlab.com/api/v4/projects/4207231/releases/permalink/latest',
		path: 'tag_name',
	},
	urls: [
		'https://gitlab.com/api/v4/projects/4207231/packages/generic/graphviz-releases/{version}/windows_10_cmake_Release_graphviz-install-{version}-win32.exe',
		'https://gitlab.com/api/v4/projects/4207231/packages/generic/graphviz-releases/{version}/windows_10_cmake_Release_graphviz-install-{version}-win64.exe',
	],
});
