sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"mt/ka/managetravel/test/integration/pages/TravelList",
	"mt/ka/managetravel/test/integration/pages/TravelObjectPage",
	"mt/ka/managetravel/test/integration/pages/BookingObjectPage"
], function (JourneyRunner, TravelList, TravelObjectPage, BookingObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('mt/ka/managetravel') + '/index.html',
        pages: {
			onTheTravelList: TravelList,
			onTheTravelObjectPage: TravelObjectPage,
			onTheBookingObjectPage: BookingObjectPage
        },
        async: true
    });

    return runner;
});

