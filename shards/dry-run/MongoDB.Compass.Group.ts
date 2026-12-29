function compass(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'mongodb-js',
			repo: 'compass',
		},
		version: '{version}.0',
		urls: [
			`https://github.com/mongodb-js/compass/releases/download/{github.rawTag}/mongodb-compass${file}-{version}-win32-x64.msi`,
		],
	});
}

export default {
	'MongoDB.Compass.Full': compass(''),
	'MongoDB.Compass.Isolated': compass('-isolated'),
	'MongoDB.Compass.Readonly': compass('-readonly'),
};
