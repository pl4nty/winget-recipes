export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://lode-ergometry.com/product/lode-ergometry-manager-lem-10/',
		regex: /(?<build>\d+)\/07\/LodeErgometryManager_(?<version>\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://lode-ergometry.com/wp-content/uploads/{captures.build}/07/LodeErgometryManager_{version}.msi',
	],
});
