const { log, LogLevel } = require("@peacockproject/core/loggingInterop")

module.exports = function YachtPlugin(controller) {
	controller.missionsInLocation["h3"]["LOCATION_MIAMI"] = [
		"c1d015b4-be08-4e44-808e-ada0f387656f",
		"b573932d-7a34-44f1-bcf4-ea8f79f75710",
		"aee6a16f-6525-4d63-a37f-225e293c6118"
	]

	controller.configManager.configs.Entrances["assembly:/_pro/scenes/missions/thefacility/_scene_mission_yacht.entity"] = [
		"59739ad0-bc5e-4106-9b30-253f07b15b9a"
	]

	log(LogLevel.INFO, "[Real Yacht] Mission and escalation can be found in Miami destination")
}
