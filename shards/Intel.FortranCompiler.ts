export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://raw.githubusercontent.com/oneapi-src/oneapi-ci/master/.github/workflows/build_all.yml',
		regex:
			/(?<url>https:\/\/registrationcenter-download\.intel\.com\/akdlm\/IRC_NAS\/[0-9a-f-]+\/intel-fortran-compiler-(?<version>\d+\.\d+\.\d+)\.\d+_offline\.exe)/i,
	},
	urls: ['{captures.url}'],
});
