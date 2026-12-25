export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://okta.okta.com/api/v1/artifacts/WINDOWS_OKTA_VERIFY/download?releaseChannel=GA'],
		regex: /\/WINDOWS_OKTA_VERIFY\/(?<version>\d+(?:\.\d+)+)\/(?<file>OktaVerifySetup-[^/]+\.exe)/i,
	},
	urls: ['https://ok1static2.oktacdn.com/artifacts/WINDOWS_OKTA_VERIFY/{version}/{captures.file}'],
});
