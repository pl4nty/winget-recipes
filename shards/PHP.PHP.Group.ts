function php(regex: RegExp, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://downloads.php.net/~windows/releases/releases.json',
			regex,
		},
		urls: [
			`https://downloads.php.net/~windows/releases/archives/php-{version}-${file}Win32-{captures.toolset}-x64.zip`,
			`https://downloads.php.net/~windows/releases/archives/php-{version}-${file}Win32-{captures.toolset}-x86.zip`,
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.php.net/ChangeLog-8.php#{version}',
		},
	});
}

export default {
	'PHP.PHP.8.2': php(
		/"8\.2":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"ts-(?<toolset>v[cs]\d+)-x64"/i,
		'',
	),
	'PHP.PHP.8.3': php(
		/"8\.3":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"ts-(?<toolset>v[cs]\d+)-x64"/i,
		'',
	),
	'PHP.PHP.8.4': php(
		/"8\.4":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"ts-(?<toolset>v[cs]\d+)-x64"/i,
		'',
	),
	'PHP.PHP.8.5': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://downloads.php.net/~windows/releases/releases.json',
			regex: /"8\.5":\s*\{\s*"version":\s*"(?<version>8\.5\.\d+)(?<build>[^"]*)"/i,
		},
		urls: [
			'https://downloads.php.net/~windows/releases/archives/php-{version}{captures.build}-Win32-vs17-x64.zip',
			'https://downloads.php.net/~windows/releases/archives/php-{version}{captures.build}-Win32-vs17-x86.zip',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.php.net/ChangeLog-8.php#{version}',
		},
	}),
	'PHP.PHP.NTS.8.2': php(
		/"8\.2":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"nts-(?<toolset>v[cs]\d+)-x64"/i,
		'nts-',
	),
	'PHP.PHP.NTS.8.3': php(
		/"8\.3":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"nts-(?<toolset>v[cs]\d+)-x64"/i,
		'nts-',
	),
	'PHP.PHP.NTS.8.4': php(
		/"8\.4":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"nts-(?<toolset>v[cs]\d+)-x64"/i,
		'nts-',
	),
	'PHP.PHP.NTS.8.5': php(
		/"8\.5":\s*\{\s*"version":\s*"(?<version>\d+(?:\.\d+)+)(?:-\d+)?",[\s\S]*?"nts-(?<toolset>v[cs]\d+)-x64"/i,
		'nts-',
	),
};
