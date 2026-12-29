function securityComplianceToolkit(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'file',
		},
		urls: [
			`https://download.microsoft.com/download/8/5/c/85c25433-a1b0-4ffa-9429-7e023e7da8d8/${file}.zip`,
		],
		state: {
			source: 'response-header',
			url: `https://download.microsoft.com/download/8/5/c/85c25433-a1b0-4ffa-9429-7e023e7da8d8/${file}.zip`,
			header: 'etag',
		},
		replace: true,
	});
}

export default {
	'Microsoft.SecurityComplianceToolkit.LGPO': securityComplianceToolkit('LGPO'),
	'Microsoft.SecurityComplianceToolkit.PolicyAnalyzer': securityComplianceToolkit('PolicyAnalyzer'),
	'Microsoft.SecurityComplianceToolkit.SetObjectSecurity':
		securityComplianceToolkit('SetObjectSecurity'),
};
