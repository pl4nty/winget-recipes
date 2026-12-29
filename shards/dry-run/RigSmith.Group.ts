function rigSmith(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'rigsmith',
			repo: 'rigsmith',
		},
		urls: [
			`https://github.com/rigsmith/rigsmith/releases/download/v{version}/${file}_{version}_windows_amd64.zip`,
			`https://github.com/rigsmith/rigsmith/releases/download/v{version}/${file}_{version}_windows_arm64.zip`,
		],
	});
}

export default {
	'RigSmith.ChangeRig': rigSmith('changerig'),
	'RigSmith.ClaudeRig': rigSmith('clauderig'),
	'RigSmith.Rig': rigSmith('rig'),
	'RigSmith.Rigsmith': rigSmith('rigsmith'),
	'RigSmith.ShipRig': rigSmith('shiprig'),
};
