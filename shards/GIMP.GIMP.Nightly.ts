export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.gimp.org/gimp_versions.json',
		regex:
			/"DEVELOPMENT":\s*\[\s*\{\s*"version":\s*"(?<version>(?<major>\d+)\.(?<minor>\d+)\.[^"]+)"[\s\S]*?"windows":\s*\[\s*\{[\s\S]*?"filename":\s*"(?<file>[^"]+\.exe)"/i,
	},
	urls: [
		'https://download.gimp.org/gimp/v{captures.major}.{captures.minor}/windows/{captures.file}',
	],
});
