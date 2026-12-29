export default {
	'GIMP.GIMP': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.gimp.org/gimp_versions.json',
			regex:
				/"version":\s*"(?<version>(?<minor>\d+\.\d+)\.\d+)"[\s\S]*?"windows":\s*\[\s*\{[^}]*?"filename":\s*"(?<file>gimp-[^"]+-setup[^"]*\.exe)"/i,
		},
		urls: ['https://download.gimp.org/gimp/v{captures.minor}/windows/{captures.file}'],
	}),
	'GIMP.GIMP.Nightly': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.gimp.org/gimp_versions.json',
			regex:
				/"DEVELOPMENT":\s*\[\s*\{\s*"version":\s*"(?<version>(?<major>\d+)\.(?<minor>\d+)\.[^"]+)"[\s\S]*?"windows":\s*\[\s*\{[\s\S]*?"filename":\s*"(?<file>[^"]+\.exe)"/i,
		},
		urls: [
			'https://download.gimp.org/gimp/v{captures.major}.{captures.minor}/windows/{captures.file}',
		],
	}),
};
