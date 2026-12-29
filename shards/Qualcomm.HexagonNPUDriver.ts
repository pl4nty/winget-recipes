export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://softwarecenter.qualcomm.com/api/download/software/tools/Qualcomm_HND/Windows/ARM64/1.0.0.14/Qualcomm_Hexagon_NPU_Driver-v1.0.0.14.zip',
		],
		regex: /HND\/Windows\/ARM64\/(\d+(?:\.\d+)+)/i,
	},
});
