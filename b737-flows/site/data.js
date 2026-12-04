window.OMB = {
 "phases": [
  {
   "id": "epu",
   "title": "Electrical Power Up – F/O",
   "section": "2.2.9",
   "pages": {
    "ch": "21–23",
    "pdf": "89–91"
   },
   "trigger": [
    "2.2.8 Amplified procedures: Before each flight the captain, first officer or maintenance crew must verify that airplane is satisfactory for flight. The F/O will complete the Electrical Power UP procedure and Preliminary Preflight Procedure if it was not otherwise stated by Captain."
   ],
   "intro": [
    "Power up procedure is extracted from SP.6.1 and inserted for the logical sequence of the flight preparation.",
    "The following procedure is accomplished to permit safe application of electrical power."
   ],
   "who": "F/O",
   "callouts": [],
   "rows": [
    {
     "who": "FO",
     "panel": "Electrical panel",
     "mock": {
      "img": "ovh",
      "x": 0.2255,
      "y": 0.5142
     },
     "mockNG": {
      "img": "ngovh",
      "x": 0.4088,
      "y": 0.2426
     },
     "page": {
      "ch": "21",
      "pdf": "89"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "BATTERY switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 395,
         "y": 1157
        },
        "NG": {
         "img": "ngovh",
         "x": 632,
         "y": 625
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Electrical panel",
     "mock": {
      "img": "ovh",
      "x": 0.2683,
      "y": 0.5764
     },
     "mockNG": {
      "img": "ngovh",
      "x": 0.4301,
      "y": 0.2698
     },
     "page": {
      "ch": "21",
      "pdf": "89"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "STANDBY POWER switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 470,
         "y": 1297
        },
        "NG": {
         "img": "ngovh",
         "x": 665,
         "y": 695
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Flight control panel",
     "mock": {
      "img": "ovh",
      "x": 0.1142,
      "y": 0.4942
     },
     "mockNG": {
      "img": "ngovh",
      "x": 0.3545,
      "y": 0.2026
     },
     "page": {
      "ch": "21",
      "pdf": "89"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ALTERNATE FLAPS master switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 200,
         "y": 1112
        },
        "NG": {
         "img": "ngovh",
         "x": 548,
         "y": 522
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Windshield wiper",
     "mock": {
      "img": "ovh",
      "x": 0.3938,
      "y": 0.8689
     },
     "mockNG": {
      "img": "ngovh",
      "x": 0.4495,
      "y": 0.3591
     },
     "page": {
      "ch": "21",
      "pdf": "89"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Windshield WIPER selector",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 690,
         "y": 1955
        },
        "NG": {
         "img": "ngovh",
         "x": 695,
         "y": 955,
         "check": "На NG-макете два селектора: L WIPER и R WIPER. В OM-B для Electrical Power Up сказано «Windshield WIPER selector» (ед. ч.). Метка стоит на L WIPER. ⚠ проверить"
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Hydraulic panel",
     "mock": {
      "img": "ovh",
      "x": 0.5565,
      "y": 0.64
     },
     "mockNG": {
      "img": "ngovh",
      "x": 0.5602,
      "y": 0.2776
     },
     "page": {
      "ch": "21",
      "pdf": "89"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ELECTRIC HYDRAULIC PUMPS switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1430
        },
        "NG": {
         "img": "ngovh",
         "x": 867,
         "y": 715
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Landing gear panel",
     "mock": {
      "img": "ip",
      "x": 0.6291,
      "y": 0.3985
     },
     "mockNG": {
      "img": "ngip",
      "x": 0.5886,
      "y": 0.5551
     },
     "page": {
      "ch": "21",
      "pdf": "89"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "LANDING GEAR lever",
       "val": "DN",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1262,
         "y": 450
        },
        "NG": {
         "img": "ngip",
         "x": 910,
         "y": 1430
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the green landing gear indicator lights are illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the red landing gear indicator lights are extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Weather radar",
     "mock": {
      "img": "ip",
      "x": 0.4965,
      "y": 0.6309
     },
     "mockNG": {
      "img": "ngped",
      "x": 0.4916,
      "y": 0.8599
     },
     "page": {
      "ch": "21",
      "pdf": "89"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "WEATHER RADAR",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2215
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Electrical panel",
     "mock": {
      "img": "ovh",
      "x": 0.2626,
      "y": 0.7244
     },
     "mockNG": {
      "img": "ngovh",
      "x": 0.4301,
      "y": 0.3125
     },
     "page": {
      "ch": "22",
      "pdf": "90"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "If external power is needed:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the GRD POWER AVAILABLE light is illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "GRD POWER switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 460,
         "y": 1635
        },
        "NG": {
         "img": "ngovh",
         "x": 665,
         "y": 805
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the BUS OFF lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the TRANSFER BUS OFF lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the STANDBY PWR OFF light is extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Overheat and fire protection panel",
     "mock": {
      "img": "aft",
      "x": 0.452,
      "y": 0.4108
     },
     "mockNG": {
      "img": "ngped",
      "x": 0.4916,
      "y": 0.8133
     },
     "page": {
      "ch": "22",
      "pdf": "90"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Overheat and fire protection panel",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 557,
         "y": 760
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2095
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the engine No. 1, APU and the engine No. 2 fire switches are in."
      },
      {
       "k": "A",
       "tag": "",
       "item": "OVERHEAT DETECTOR switches",
       "val": "NORMAL",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 327,
         "y": 722
        },
        "NG": {
         "img": "ngped",
         "x": 669,
         "y": 2070
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "TEST switch",
       "val": "Hold to FAULT/INOP",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 340,
         "y": 805
        },
        "NG": {
         "img": "ngped",
         "x": 667,
         "y": 2112
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the MASTER CAUTION lights are illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the OVHT/DET annunciator is illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the FAULT light is illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "If the FAULT light fails to illuminate, the fault monitoring system is inoperative."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the APU DET INOP light is illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Do not operate the APU if the APU DET INOP light fails to illuminate."
      },
      {
       "k": "N",
       "tag": "",
       "text": "The fire warning light flashes and the horn sounds on the APU ground control panel when this test is done with the APU running. This can be mistaken by the ground crew as an APU fire."
      },
      {
       "k": "A",
       "tag": "",
       "item": "TEST switch",
       "val": "Hold to OVHT/FIRE",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 340,
         "y": 805
        },
        "NG": {
         "img": "ngped",
         "x": 667,
         "y": 2112
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the fire warning bell sounds."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the master FIRE WARN lights are illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the MASTER CAUTION lights are illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the OVHT/DET annunciator is illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Master FIRE WARN light",
       "val": "Push",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1452,
         "y": 72
        },
        "NG": {
         "img": "ngip",
         "x": 1124,
         "y": 1172
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the master FIRE WARN lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the fire warning bell cancels."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the engine No. 1, APU and the engine No. 2 fire switches stay illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the ENG 1 OVERHEAT and ENG 2 OVERHEAT lights stay illuminated"
      },
      {
       "k": "A",
       "tag": "",
       "item": "EXTINGUISHER TEST switch",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 795,
         "y": 760
        },
        "NG": {
         "img": "ngped",
         "x": 866,
         "y": 2087
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "TEST Switch",
       "val": "Position to 1 and hold",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 795,
         "y": 760
        },
        "NG": {
         "img": "ngped",
         "x": 866,
         "y": 2087
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the three green extinguisher test lights are illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "TEST Switch",
       "val": "Release",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 795,
         "y": 760
        },
        "NG": {
         "img": "ngped",
         "x": 866,
         "y": 2087
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the three green extinguisher test lights are extinguished."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Repeat for test position 2."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "APU",
     "mock": {
      "img": "ovh",
      "x": 0.3025,
      "y": 0.9333
     },
     "mockNG": {
      "img": "ngovh",
      "x": 0.4541,
      "y": 0.3901
     },
     "page": {
      "ch": "23",
      "pdf": "91"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "APU switch (as needed)",
       "val": "START",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 530,
         "y": 2095
        },
        "NG": {
         "img": "ngovh",
         "x": 702,
         "y": 1005
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "If extended APU operation is required on the ground and fuel is loaded in the centre tank, place the left centre tank fuel pump switch ON to prevent a fuel imbalance before takeoff."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Center tank fuel pump switches should be positioned ON only if the fuel quantity in the centre tank exceeds 453 kgs/1000 lbs."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Do not operate the center tank fuel pumps with the flight deck unattended."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Whenever the APU is operating and AC electrical power is on the airplane busses, extended service life of the APU fuel control unit can be realized by operating at least one fuel boost pump to supply fuel under pressure to the APU."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Electrical panel (APU GEN)",
     "mock": {
      "img": "ovh",
      "x": 0.2654,
      "y": 0.8067
     },
     "mockNG": {
      "img": "ngovh",
      "x": 0.4282,
      "y": 0.3494
     },
     "page": {
      "ch": "23",
      "pdf": "91"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When the APU GEN OFF BUS light is illuminated:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "APU GENERATOR bus switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 460,
         "y": 1815
        },
        "NG": {
         "img": "ngovh",
         "x": 662,
         "y": 900
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the BUS OFF lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the TRANSFER BUS OFF lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the STANDBY PWR OFF light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the APU MAINT light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the APU LOW OIL PRESSURE light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the APU FAULT light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the APU OVERSPEED light is extinguished"
      },
      {
       "k": "N",
       "tag": "",
       "text": "Run the APU for two full minutes (NG) one full minute (CL) before using it as a bleed air source."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Overheat and fire protection panel",
     "mock": {
      "img": "aft",
      "x": 0.2769,
      "y": 0.4351
     },
     "mockNG": {
      "img": "ngped",
      "x": 0.4314,
      "y": 0.8199
     },
     "page": {
      "ch": "23",
      "pdf": "91"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Wheel well fire warning system",
       "val": "Test",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 340,
         "y": 805
        },
        "NG": {
         "img": "ngped",
         "x": 667,
         "y": 2112
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "If external power is available and ON, Wheel well fire warning system test may be performed as part of Overheat and fire protection panel test"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Test switch",
       "val": "Hold to OVHT/FIRE",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 340,
         "y": 805
        },
        "NG": {
         "img": "ngped",
         "x": 667,
         "y": 2112
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify fire warning bell sounds, master FIRE WARN lights, MASTER CAUTION lights and OVHT/DET annunciator illuminate."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Fire warning BELL CUTOUT switch",
       "val": "Push",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 570,
         "y": 715
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2062,
         "check": "Кнопка BELL CUTOUT на NG-макете частично закрыта рукоятками; метка поставлена у надписи BELL CUTOUT. ⚠ проверить"
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the master FIRE WARN lights extinguish."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the fire warning bell cancels."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the WHEEL WELL fire warning light is illuminated."
      }
     ]
    }
   ]
  },
  {
   "id": "prelim",
   "title": "Preliminary Preflight Procedure – F/O",
   "section": "2.2.10",
   "pages": {
    "ch": "23–28",
    "pdf": "91–96"
   },
   "trigger": [
    "The Preliminary Preflight Procedure assumes that the Electrical Power Up supplementary procedure is complete."
   ],
   "intro": [
    "A full IRS alignment is recommended before each flight. If time does not allow a full alignment, do the Fast Realignment supplementary procedure."
   ],
   "who": "F/O (2.2.8: if it was not otherwise stated by Captain)",
   "callouts": [],
   "rows": [
    {
     "who": "FO",
     "panel": "IRS mode selectors (Aft overhead)",
     "mock": {
      "img": "ovh",
      "x": 0.2637,
      "y": 0.26
     },
     "mockNG": null,
     "page": {
      "ch": "23",
      "pdf": "91"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "IRS mode selectors",
       "val": "OFF, then NAV",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 462,
         "y": 585
        },
        "NG": {
         "img": "ngovh",
         "x": 663,
         "y": 290
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the ON DC lights illuminate then extinguish."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the ALIGN lights are illuminated."
      },
      {
       "k": "V",
       "tag": "X:3722,3723,3724",
       "text": "(Except UP-B3722, UP-B3723, UP-B3724) The UNABLE REQD NAV PERF-RNP message can show until IRS alignment is complete."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Voice recorder",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "24",
      "pdf": "92"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG only) VOICE RECORDER switch",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 1015,
         "y": 457
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Systems quantities",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "24",
      "pdf": "92"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify that the following are sufficient for flight:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "oxygen pressure"
      },
      {
       "k": "V",
       "tag": "",
       "text": "engine oil quantity"
      },
      {
       "k": "N",
       "tag": "",
       "text": "The most accurate information about the amount of oil is available not less than 5 minutes and no greater than 30 minutes after engine shutdown."
      },
      {
       "k": "V",
       "tag": "",
       "text": "hydraulic quantity"
      },
      {
       "k": "N",
       "tag": "",
       "text": "Valid only when airplane is on ground with both engines shutdown or after landing with flaps up during taxi–in."
      },
      {
       "k": "V",
       "tag": "",
       "text": "fuel quantity, if refuelling is completed"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check oil temperature. If the oil temperature is below -20 degrees Celsius, pilot must call maintenance personnel to heat up oil. Engine start with cold oil can lead to damage of starter mechanism."
      },
      {
       "k": "X",
       "tag": "",
       "text": "It is necessary to move ENGINE START SWICH to CONT mode for oil temperature check on the ground."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Do the remaining actions after a crew change or maintenance action."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Crew oxygen (mask panel)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "24",
      "pdf": "92"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "The following oxygen pressure drop test only needs to be performed at one crewmember station."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Oxygen pressure drop",
       "val": "Test"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Note the crew oxygen pressure."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "H",
       "tag": "CL+T:3725",
       "text": "UP-B3721, UP-B3722, UP-B3723, UP-B3724, UP-B3725, UP-B3729:"
      },
      {
       "k": "A",
       "tag": "CL+T:3725",
       "item": "RESET/TEST switch",
       "val": "Slide down and hold"
      },
      {
       "k": "V",
       "tag": "CL+T:3725",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "CL+T:3725",
       "item": "EMERGENCY/TEST selector",
       "val": "Push and hold"
      },
      {
       "k": "X",
       "tag": "CL+T:3725",
       "text": "Continue to hold the RESET/TEST switch down and push the EMERGENCY/TEST selector for 5 seconds. Verify that the yellow cross shows continuously in the flow indicator."
      },
      {
       "k": "V",
       "tag": "CL+T:3725",
       "text": "Verify that the crew oxygen pressure does not decrease more than 100 psig."
      },
      {
       "k": "A",
       "tag": "CL+T:3725",
       "item": "Normal/100% selector",
       "val": "100%"
      },
      {
       "k": "A",
       "tag": "CL+T:3725",
       "item": "Crew oxygen pressure",
       "val": "Check"
      },
      {
       "k": "V",
       "tag": "CL+T:3725",
       "text": "Verify that the pressure is sufficient for dispatch."
      },
      {
       "k": "H",
       "tag": "T:3733,3734,3735,3736",
       "text": "UP-B3733, UP-B3734, UP-B3735, UP-B3736:"
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Oxygen pressure drop",
       "val": "Test"
      },
      {
       "k": "X",
       "tag": "T:3733,3734,3735,3736",
       "text": "Note the crew oxygen pressure."
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "TEST/RESET switch",
       "val": "Push and hold"
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Regulator selector",
       "val": "Rotate to EMER"
      },
      {
       "k": "X",
       "tag": "T:3733,3734,3735,3736",
       "text": "Continue to hold the TEST/RESET switch down with the regulator selector in the EMER position for 5 seconds. Verify that the yellow cross shows continuously in the flow indicator."
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "Verify that the crew oxygen pressure does not decrease more than 100 psig."
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "If the oxygen cylinder valve is not in the full open position, pressure can: decrease rapidly, or decrease more than 100 psig, or increase slowly back to normal."
      },
      {
       "k": "X",
       "tag": "T:3733,3734,3735,3736",
       "text": "Release the TEST/RESET switch and rotate the regulator selector to 100%. Verify that the yellow cross does not show in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Crew oxygen pressure",
       "val": "Check"
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "Verify that the pressure is sufficient for dispatch."
      },
      {
       "k": "H",
       "tag": "T:3730,3731,3732,3741",
       "text": "UP-B3730, UP-B3731 ,UP-B3732, UP-B3741:"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Oxygen pressure drop",
       "val": "Test"
      },
      {
       "k": "X",
       "tag": "T:3730,3731,3732,3741",
       "text": "Note the crew oxygen pressure."
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "TEST/RESET switch",
       "val": "Push and hold"
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "EMERGENCY/Test selector",
       "val": "Push and hold"
      },
      {
       "k": "X",
       "tag": "T:3730,3731,3732,3741",
       "text": "Continue to hold the TEST/RESET switch down and push the EMERGENCY/Test selector for 5 seconds. Verify that the yellow cross shows continuously in the flow indicator."
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "Verify that the crew oxygen pressure does not decrease more than 100 psig."
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "If the oxygen cylinder valve is not in the full open position, pressure can: decrease rapidly, or decrease more than 100 psig, or increase slowly back to normal."
      },
      {
       "k": "X",
       "tag": "T:3730,3731,3732,3741",
       "text": "Release the TEST/RESET switch and the EMERGENCY/Test selector. Verify that the yellow cross does not show in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Normal/100% switch",
       "val": "100%"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Crew oxygen pressure",
       "val": "Check"
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "Verify that the pressure is sufficient for dispatch."
      }
     ]
    },
    {
     "who": "B",
     "panel": "Maintenance documents",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "25",
      "pdf": "93"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Maintenance documents",
       "val": "Check"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that maintenance status is acceptable for flight and ensure MEL/CDL items are in agreement with authorized dispatch deviations, if required."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Both the Commander and the First Officer must check the aircraft serviceability through the Aircraft Technical Log Book (ATLB), in particular the Maintenance Service Check (MSC) expiration (CL 24hr, NG 48hrs)."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Inform other crew member(s) about deferred maintenance items or other technical issues from maintenance records."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Flight deck door",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "26",
      "pdf": "94"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "Perform the entire cockpit security check together with the steps of Preliminary Preflight Procedure (for details OM-A Chapter 10, if needed)"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Flight Deck Door Access procedure",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "FLIGHT DECK ACCESS SYSTEM switch",
       "val": "Guard closed"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Observer’s Workplace",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "26",
      "pdf": "94"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At Observer’s Workplace:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Open and check seat for functionality"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check that microphone (and headphones, if installed) is connected"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check oxygen mask, smoke goggles and other emergency equipment"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Gear Manual Release Door",
       "val": "Open and Check"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "FIRST OFFICER’S side",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "26",
      "pdf": "94"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At FIRST OFFICER’S side:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "QRH Storage",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Area behind the pedals",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Sunvisors Storage",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Emergency equipment (RHS)",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Fire extinguisher",
       "val": "Checked and stowed"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) Crew oxygen valve",
       "val": "Open"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Circuit breakers (P6 panel)",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "CCTV (if installed)",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Escape rope (RHS)",
       "val": "Stowed"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Aft Overhead Panel: Flight recorder",
     "mock": {
      "img": "ovh",
      "x": 0.6478,
      "y": 0.1844
     },
     "mockNG": null,
     "page": {
      "ch": "26",
      "pdf": "94"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Aft Overhead Panel"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Flight recorder switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1135,
         "y": 415
        },
        "NG": {
         "img": "ngovh",
         "x": 960,
         "y": 225
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the OFF light is illuminated"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Aft Overhead Panel: MACH AIRSPEED WARNING TEST",
     "mock": {
      "img": "ovh",
      "x": 0.7363,
      "y": 0.1844
     },
     "mockNG": null,
     "page": {
      "ch": "26",
      "pdf": "94"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "MACH AIRSPEED WARNING TEST switches",
       "val": "Push, one at a time",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1290,
         "y": 415
        },
        "NG": {
         "img": "ngovh",
         "x": 1034,
         "y": 227
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify the clacker sounds."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Aft Overhead Panel: STALL WARNING TEST",
     "mock": {
      "img": "ovh",
      "x": 0.6906,
      "y": 0.2302
     },
     "mockNG": null,
     "page": {
      "ch": "26",
      "pdf": "94"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "STALL WARNING TEST switches",
       "val": "Push and hold, one at a time",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 518
        },
        "NG": {
         "img": "ngovh",
         "x": 996,
         "y": 264
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that each control column vibrates when the respective switch is pushed."
      },
      {
       "k": "N",
       "tag": "",
       "text": "The stall warning test requires that AC transfer busses are powered for up to 4 minutes."
      },
      {
       "k": "N",
       "tag": "",
       "text": "With hydraulic power off, the leading edge flaps may droop enough to cause an asymmetry signal, resulting in a failure of the stall warning system test. Should this occur, obtain a clearance to pressurize the hydraulic system, place the “B” system electric pump ON and retract the flaps. When flaps are retracted repeat the test. At the completion of the test, turn the “B” system electric pump “OFF”."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Emergency EVACUATION",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "26",
      "pdf": "94"
     },
     "tag": "T:3724",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(UP-B3724) Emergency EVACUATION activation switch",
       "val": "Guard closed"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the EVAC light is extinguished"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ENGINE panel (Aft overhead)",
     "mock": {
      "img": "ovh",
      "x": 0.524,
      "y": 0.1822
     },
     "mockNG": null,
     "page": {
      "ch": "26–27",
      "pdf": "94–95"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ENGINE panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 918,
         "y": 410
        },
        "NG": {
         "img": "ngovh",
         "x": 866,
         "y": 219
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the REVERSER lights are extinguished."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Verify that the ENGINE CONTROL lights are extinguished."
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) EEC switches",
       "val": "ON",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 866,
         "y": 219
        }
       }
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) PMC switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 918,
         "y": 410
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the INOP lights are extinguished."
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Verify that the LOW IDLE light is extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Oxygen panel (Aft overhead)",
     "mock": {
      "img": "ovh",
      "x": 0.5765,
      "y": 0.2467
     },
     "mockNG": null,
     "page": {
      "ch": "27",
      "pdf": "95"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Oxygen panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1010,
         "y": 555
        },
        "NG": {
         "img": "ngovh",
         "x": 906,
         "y": 277
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "PASSENGER OXYGEN switch activation causes deployment of the passenger oxygen masks."
      },
      {
       "k": "A",
       "tag": "",
       "item": "PASSENGER OXYGEN switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1010,
         "y": 555
        },
        "NG": {
         "img": "ngovh",
         "x": 906,
         "y": 277
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the PASS OXY ON light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify pressure meets dispatch requirements."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Landing gear indicator lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "27",
      "pdf": "95"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) Landing gear indicator lights",
       "val": "Verify illuminated",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 830,
         "y": 330
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Secondary Landing gear indicator lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "27",
      "pdf": "95"
     },
     "tag": "T:3724",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(UP-B3724) Secondary Landing gear indicator lights",
       "val": "Verify illuminated"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "SERVICE INTERPHONE (Aft overhead)",
     "mock": {
      "img": "ovh",
      "x": 0.3938,
      "y": 0.2044
     },
     "mockNG": null,
     "page": {
      "ch": "27",
      "pdf": "95"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "SERVICE INTERPHONE switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 690,
         "y": 460
        },
        "NG": {
         "img": "ngovh",
         "x": 763,
         "y": 238
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ELT",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "27",
      "pdf": "95"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) ELT switch (as installed)",
       "val": "ARM / AUTO"
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) ELT switch",
       "val": "Guard closed",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 556,
         "y": 227
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the ELT light is extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "PSEU light",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "27",
      "pdf": "95"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) PSEU light",
       "val": "Verify extinguished",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 567,
         "y": 344
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "GPS light",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "27",
      "pdf": "95"
     },
     "tag": "NG+T:3721,3729",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG and UP-B3721, UP-B3729) GPS light",
       "val": "Verify extinguished",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 663,
         "y": 236
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ILS / GLS lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "27",
      "pdf": "95"
     },
     "tag": "T:3741",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(UP-B3741) ILS light",
       "val": "Verify extinguished"
      },
      {
       "k": "A",
       "tag": "",
       "item": "(UP-B3741) GLS light",
       "val": "Verify extinguished"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Captain’s side",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "27",
      "pdf": "95"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At Captain’s side:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Escape rope (LHS)",
       "val": "Stowed"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Circuit breakers (control stand, P18 panel)",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Emergency equipment (LHS)",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Sunvisors Storage",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Area behind the pedals",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "QRH Storage",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "PBE",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Landing gear pins",
       "val": "3 Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Pitot covers",
       "val": "4 Check"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) Nose wheel viewer",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Crash axe",
       "val": "Stowed"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Coat Storage",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Documents (in accordance with SCAT E-library, PDF file “E-Lib LOG”)",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Other needed equipment",
       "val": "Checked and stowed"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Parking brake",
     "mock": {
      "img": "aft",
      "x": 0.3135,
      "y": 0.3297
     },
     "mockNG": null,
     "page": {
      "ch": "27",
      "pdf": "95"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Parking brake",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 385,
         "y": 610
        },
        "NG": {
         "img": "ngped",
         "x": 683,
         "y": 2042
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set the parking brake if brake wear indicators will be checked during the exterior inspection"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Flight deck entry video panel/display",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "28",
      "pdf": "96"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flight deck entry video panel/display",
       "val": "Check/ON"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Switch on the system and verify correct operation and orientation of the three cameras."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Leave the system ON until before taxi."
      }
     ]
    },
    {
     "who": "CFO",
     "panel": "PA and Interphone",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "28",
      "pdf": "96"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "PA and Interphone",
       "val": "Check"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Captain or F/O makes a call via PA system and verify proper operation."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Ask flight attendants to call flight deck from each single flight attendant station; verify chime sounds and the blue CALL light on the fwd overhead panel illuminates than establish two way communications via interphone from flight deck to any single flight attendant station."
      }
     ]
    },
    {
     "who": "B",
     "panel": "EFB",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "28",
      "pdf": "96"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "Each pilot complete EFB Pre-Flight Checklist."
      }
     ]
    }
   ]
  },
  {
   "id": "refuel",
   "title": "Refueling (2.2.10.1)",
   "section": "2.2.10.1",
   "pages": {
    "ch": "28–30",
    "pdf": "96–98"
   },
   "trigger": [
    "Refueling procedure is extracted from SP.12.2 and inserted for the logical sequence of the flight preparation."
   ],
   "intro": [
    "Fuel quantity calculation is performing using remain fuel in ATLB, corrected total fuel in OFP and fuel density.",
    "If fuel is available upon arrival of crew, start the refueling process as soon as possible to decrease the possibility of delay."
   ],
   "who": "Не указано в документе",
   "callouts": [],
   "rows": [
    {
     "who": "-",
     "panel": "Refueling",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "28",
      "pdf": "96"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "Remain fuel in ATLB should be equal with remain fuel on board"
      }
     ]
    },
    {
     "who": "-",
     "panel": "Fuel Load Distribution",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "28",
      "pdf": "96"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Main tanks No. 1 and No. 2 should normally be serviced equally until full. Additional fuel is loaded into the center tank until the desired fuel load is reached."
      },
      {
       "k": "N",
       "tag": "NG",
       "text": "for NG only: If required amount of fuel for flight is less than 19500 kg, fuel filling to each wing tanks 3700 kg is a good practice (please take into account fuel density and ambient temperature).This note protect crew from fuel spilling."
      },
      {
       "k": "H",
       "tag": "T:3721,3722,3723",
       "text": "UP-B3721, UP-B3722, UP-B3723"
      },
      {
       "k": "N",
       "tag": "T:3721,3722,3723",
       "text": "Main tanks No. 1 and No. 2 must be scheduled to be full if the center tank contains more than 1000 pounds of fuel. With less than 1000 pounds of center tank fuel, partial main tank fuel may be loaded provided the effects of balance have been considered."
      },
      {
       "k": "H",
       "tag": "T:3724,3729",
       "text": "UP-B3724, UP-B3729"
      },
      {
       "k": "N",
       "tag": "T:3724,3729",
       "text": "Main tanks No. 1 and No. 2 must be scheduled to be full if the center tank contains more than 453 kilograms of fuel. With less than 453 kilograms of center tank fuel, partial main tank fuel may be loaded provided the effects of balance have been considered."
      }
     ]
    },
    {
     "who": "-",
     "panel": "Fuel Pressure",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "28",
      "pdf": "96"
     },
     "tag": "",
     "lines": [
      {
       "k": "H",
       "tag": "T:3721,3722,3723",
       "text": "UP-B3721, UP-B3722, UP-B3723"
      },
      {
       "k": "X",
       "tag": "T:3721,3722,3723",
       "text": "Apply from a truck or fuel pit. A nozzle pressure of 50 psi provides approximately 300 U.S. gallons per minute."
      },
      {
       "k": "H",
       "tag": "T:3724,3729",
       "text": "UP-B3724, UP-B3729"
      },
      {
       "k": "X",
       "tag": "T:3724,3729",
       "text": "Apply from a truck or fuel pit. A nozzle pressure of 50 psi provides approximately 1136 liters per minute."
      }
     ]
    },
    {
     "who": "-",
     "panel": "Normal Refueling",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "29",
      "pdf": "97"
     },
     "tag": "",
     "lines": [
      {
       "k": "H",
       "tag": "CL",
       "text": "For CL only"
      },
      {
       "k": "X",
       "tag": "CL",
       "text": "When a full fuel load is required, the fuel shutoff system closes the fuelling valves automatically when the tanks are full. When a partial fuel load is required, the fuel quantity indicators are monitored and the fuelling valves are closed by manually positioning the fuelling valve switches to CLOSED when the desired fuel quantity is aboard the airplane."
      },
      {
       "k": "H",
       "tag": "NG",
       "text": "For NG only"
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "The RH tank fuels slightly faster than the left-hand (LH) tank."
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "Fuel the RH tank part way, approximately 80%, and then wait approximately 6 to 7 minutes to let the cold and warm fuel mix enough for the indication to be more representative of the actual fuel quantity in the tank. During this time, the LH tank may be fueled while waiting for the fuel to mix in the RH tank. The same procedure is needed for LH tank to let the cold and warm fuel mix enough."
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "To prevent fuel spilling follow next steps:"
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "1. Do not use the Manual Override button unless there is a known FQIS issue, and fuel quantity is detected using other means (fuel measuring sticks). a. There is a possibility of the button sticking."
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "2. If a refuel gauge starts to flash, urgently ask to release the \"deadman\" switch immediately to prevent a fuel spill. a. The flashing gauge indicates a tank which is volumetrically full as calculated by the computer. b. The refuel valve can fail to close or the float switch can fail to open resulting in over filling the tank and eventually a fuel spill."
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "3. Make sure that refuel pressure is between 35 psi and 55 psi."
      },
      {
       "k": "N",
       "tag": "NG",
       "text": "If there is fuel temperature stratification (cold fuel at the compensator and warm fuel added on top) it is possible that the gauge will not flash before a fuel spill occurs."
      },
      {
       "k": "N",
       "tag": "NG",
       "text": "If required amount of fuel for flight is less than 19500 kg, fuel filling to each wing tanks 3700 kg is a good practice (please take into account fuel density and ambient temperature).This note protect crew from fuel spilling."
      }
     ]
    },
    {
     "who": "-",
     "panel": "Refuelling with Battery Only",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "29",
      "pdf": "97"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When the APU is inoperative and no external power source is available, refuelling can be accomplished as follows:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Battery switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 395,
         "y": 1157
        },
        "NG": {
         "img": "ngovh",
         "x": 632,
         "y": 625
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Standby power switch",
       "val": "BAT",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 470,
         "y": 1297
        },
        "NG": {
         "img": "ngovh",
         "x": 665,
         "y": 695
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "The battery operates the entire fuelling system normally, including the gages and fuel shutoff system. The only limitation during this type of operation is the battery life."
      }
     ]
    },
    {
     "who": "-",
     "panel": "Refuelling with No AC or DC Power Source Available",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "29–30",
      "pdf": "97–98"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When it becomes necessary to refuel with the APU inoperative, the aircraft battery depleted, and no external power source available, refuelling can still be accomplished:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Fuelling hose nozzle",
       "val": "Attached to the refuelling receptacle"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Fuelling valves",
       "val": "Open for the tanks to be refuelled"
      },
      {
       "k": "N",
       "tag": "",
       "text": "Main tanks No. 1 and No. 2, and the center tank refuelling valves each have a red override button that must be pressed and held while fuel is being pumped into the tank. Releasing the override button allows the spring in the valve to close the valve."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Caution must be observed not to overfill a tank, since there is no automatic fuel shutoff during manual operation. When the desired amount of fuel has been pumped into the tanks, the refuelling valves for the respective tanks can be released. Main tanks No. 1 and No. 2 may also be refueled through filler ports over the wing. It is not possible to refuel the center tank externally."
      },
      {
       "k": "N",
       "tag": "",
       "text": "If Ground Transfer of Fuel need use FCOM SP.12.3"
      }
     ]
    }
   ]
  },
  {
   "id": "pfo",
   "title": "Preflight Procedure – First Officer",
   "section": "2.2.13",
   "pages": {
    "ch": "36–49",
    "pdf": "104–117"
   },
   "trigger": [
    "Initiate procedure after Captain Call “PREFLIGHT Procedure”"
   ],
   "intro": [
    "The first officer normally does this procedure. The captain shall do this procedure if required."
   ],
   "who": "First Officer (Captain if required)",
   "callouts": [
    {
     "who": "C",
     "text": "PREFLIGHT Procedure"
    }
   ],
   "rows": [
    {
     "who": "FO",
     "panel": "Flight control panel",
     "mock": {
      "img": "ovh",
      "x": 0.0571,
      "y": 0.4542
     },
     "mockNG": null,
     "page": {
      "ch": "36",
      "pdf": "104"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flight control panel",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 100,
         "y": 1022
        },
        "NG": {
         "img": "ngovh",
         "x": 520,
         "y": 520
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "FLIGHT CONTROL switches",
       "val": "Guards closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 100,
         "y": 1022
        },
        "NG": {
         "img": "ngovh",
         "x": 520,
         "y": 520
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the flight control LOW PRESSURE lights are illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Flight SPOILER switches",
       "val": "Guards closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 100,
         "y": 1022
        },
        "NG": {
         "img": "ngovh",
         "x": 520,
         "y": 520
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "YAW DAMPER switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 100,
         "y": 1022
        },
        "NG": {
         "img": "ngovh",
         "x": 520,
         "y": 520
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the YAW DAMPER light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the standby hydraulic LOW QUANTITY light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the standby hydraulic LOW PRESSURE light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "For those airplanes with Rudder System Enhancement Program (RSEP) modification, verify that the STBY RUD ON light is extinguished."
      },
      {
       "k": "A",
       "tag": "",
       "item": "ALTERNATE FLAPS master switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 100,
         "y": 1022
        },
        "NG": {
         "img": "ngovh",
         "x": 520,
         "y": 520
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "ALTERNATE FLAPS position switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 100,
         "y": 1022
        },
        "NG": {
         "img": "ngovh",
         "x": 520,
         "y": 520
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the FEEL DIFF PRESS light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the SPEED TRIM FAIL light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the MACH TRIM FAIL light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the AUTO SLAT FAIL light is extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Instrument and NAV transfer switches",
     "mock": {
      "img": "ovh",
      "x": 0.0913,
      "y": 0.6347
     },
     "mockNG": null,
     "page": {
      "ch": "36–37",
      "pdf": "104–105"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) Instrument and NAV transfer switches",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 160,
         "y": 1428
        }
       }
      },
      {
       "k": "H",
       "tag": "T:3721,3724,3729",
       "text": "UP-B3721, UP-B3724, UP-B3729"
      },
      {
       "k": "A",
       "tag": "T:3721,3724,3729",
       "item": "VHF NAV transfer switch",
       "val": "NORMAL",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 160,
         "y": 1428
        }
       }
      },
      {
       "k": "H",
       "tag": "T:3721",
       "text": "UP-B3721"
      },
      {
       "k": "A",
       "tag": "T:3721",
       "item": "Compass transfer switch",
       "val": "NORMAL",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 160,
         "y": 1428
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "IRS transfer switch",
       "val": "NORMAL",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 160,
         "y": 1428
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "EFI transfer switch",
       "val": "NORMAL",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 160,
         "y": 1428
        }
       }
      },
      {
       "k": "H",
       "tag": "T:3721",
       "text": "UP-B3721"
      },
      {
       "k": "A",
       "tag": "T:3721",
       "item": "FMC source selector switch",
       "val": "NORMAL",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 160,
         "y": 1428
        }
       }
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Заголовки бортов «UP-B3721, UP-B3724, UP-B3729» и «UP-B3721» стоят над отдельными строками; из документа неясно, относятся ли IRS transfer switch и EFI transfer switch ко всем бортам Classic или только к UP-B3721. Показано без ограничения по бортам."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "NAVIGATION panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "37",
      "pdf": "105"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) NAVIGATION panel",
       "val": "Set",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 535,
         "y": 672
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "VHF NAV transfer switch",
       "val": "NORMAL",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 535,
         "y": 672
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "IRS transfer switch",
       "val": "NORMAL",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 535,
         "y": 672
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "FMC transfer switch",
       "val": "NORMAL",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 535,
         "y": 672
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "DISPLAYS panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "37",
      "pdf": "105"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) DISPLAYS panel",
       "val": "Set",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 535,
         "y": 750
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "SOURCE selector",
       "val": "AUTO",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 535,
         "y": 750
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "CONTROL PANEL select switch",
       "val": "NORMAL",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 535,
         "y": 750
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Fuel panel",
     "mock": {
      "img": "ovh",
      "x": 0.0942,
      "y": 0.7822
     },
     "mockNG": null,
     "page": {
      "ch": "37",
      "pdf": "105"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Fuel panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 165,
         "y": 1760
        },
        "NG": {
         "img": "ngovh",
         "x": 540,
         "y": 870
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the FUEL VALVE CLOSED lights are illuminated dim."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Verify that the SPAR VALVE CLOSED lights are illuminated dim."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the FILTER BYPASS lights are extinguished."
      },
      {
       "k": "A",
       "tag": "",
       "item": "CROSSFEED selector",
       "val": "Closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 165,
         "y": 1760
        },
        "NG": {
         "img": "ngovh",
         "x": 540,
         "y": 870
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the VALVE OPEN light is extinguished."
      },
      {
       "k": "A",
       "tag": "",
       "item": "FUEL PUMP witches",
       "val": "OFF (or as needed for APU operation)",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 165,
         "y": 1760
        },
        "NG": {
         "img": "ngovh",
         "x": 540,
         "y": 870
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the centre tank fuel pump LOW PRESSURE lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the main tank fuel pump LOW PRESSURE lights are illuminated."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Electrical panel",
     "mock": {
      "img": "ovh",
      "x": 0.2454,
      "y": 0.52
     },
     "mockNG": null,
     "page": {
      "ch": "37–38",
      "pdf": "105–106"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Electrical panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 430,
         "y": 1170
        },
        "NG": {
         "img": "ngovh",
         "x": 660,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "BATTERY switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 430,
         "y": 1170
        },
        "NG": {
         "img": "ngovh",
         "x": 660,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) GALLEY power switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 430,
         "y": 1170
        },
        "NG": {
         "img": "ngovh",
         "x": 660,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) CAB/UTIL power switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 430,
         "y": 1170
        },
        "NG": {
         "img": "ngovh",
         "x": 660,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) IFE/PASS SEAT power switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 430,
         "y": 1170
        },
        "NG": {
         "img": "ngovh",
         "x": 660,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "STANDBY POWER switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 430,
         "y": 1170
        },
        "NG": {
         "img": "ngovh",
         "x": 660,
         "y": 640
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the STANDBY PWR OFF light is extinguished."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Verify that the BAT DISCHARGE light is extinguished."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Verify that the TR UNIT light is extinguished."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Verify that the ELEC light is extinguished"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Generator drive DISCONNECT switches",
       "val": "Guards closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 430,
         "y": 1170
        },
        "NG": {
         "img": "ngovh",
         "x": 660,
         "y": 640
        }
       }
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Verify that the LOW OIL PRESSURE lights are illuminated."
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Verify that the HIGH OIL TEMP lights are extinguished."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Verify that the DRIVE lights are illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "BUS TRANSFER switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 430,
         "y": 1170
        },
        "NG": {
         "img": "ngovh",
         "x": 660,
         "y": 640
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the TRANSFER BUS OFF lights are extinguished."
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Verify that the BUS OFF lights are extinguished."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Verify that the SOURCE OFF lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the GEN OFF BUS lights are illuminated."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Overheat and fire protection panel",
     "mock": {
      "img": "aft",
      "x": 0.452,
      "y": 0.4108
     },
     "mockNG": {
      "img": "ngped",
      "x": 0.4916,
      "y": 0.8133
     },
     "page": {
      "ch": "38",
      "pdf": "106"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Overheat and fire protection panel",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 557,
         "y": 760
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2095
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Do this check if the flight crew did not do the Electrical Power Up supplementary procedure. This check is needed once per a flight day."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "APU",
     "mock": {
      "img": "ovh",
      "x": 0.3025,
      "y": 0.9333
     },
     "mockNG": {
      "img": "ngovh",
      "x": 0.4541,
      "y": 0.3901
     },
     "page": {
      "ch": "38",
      "pdf": "106"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "APU switch (as needed)",
       "val": "START",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 530,
         "y": 2095
        },
        "NG": {
         "img": "ngovh",
         "x": 702,
         "y": 1005
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Do APU start as provided in the Electrical Power Up procedure"
      },
      {
       "k": "N",
       "tag": "",
       "text": "If extended APU operation is needed on the ground and the airplane buses are powered by AC electrical power, position an AC powered fuel pump ON. This extends the service life of the APU fuel control unit."
      },
      {
       "k": "N",
       "tag": "",
       "text": "If fuel is loaded in the center tank, position the left center tank fuel pump switch ON to prevent a fuel imbalance before takeoff."
      },
      {
       "k": "H",
       "tag": "T:3721,3722,3723",
       "text": "UP-B3721, UP-B3722, UP-B3723"
      },
      {
       "k": "C",
       "tag": "T:3721,3722,3723",
       "text": "Position the center tank fuel pump switches ON only if the fuel quantity in the center tank exceeds 1000 lbs."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Position the center tank fuel pump switches ON only if the fuel quantity in the center tank exceeds 453 kgs."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Do not operate the center tank fuel pumps with the flight deck unattended."
      },
      {
       "k": "Q",
       "tag": "",
       "text": "CAUTION «exceeds 453 kgs» стоит без заголовка бортов сразу после блока «UP-B3721, UP-B3722, UP-B3723 … 1000 lbs». Из документа неясно, к каким бортам он относится. Показано для всех."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Lavatory SMOKE light",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "38",
      "pdf": "106"
     },
     "tag": "",
     "lines": [
      {
       "k": "H",
       "tag": "",
       "text": "UP-B3729"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Lavatory SMOKE light",
       "val": "Verify extinguished",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 766,
         "y": 645
        }
       }
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Заголовок «UP-B3729» стоит отдельной строкой между CAUTION и «Lavatory SMOKE light». Неясно, относится ли он к Lavatory SMOKE light или к предыдущему CAUTION. Показано в обеих частях с заголовком как в документе."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "EQUIPMENT COOLING",
     "mock": {
      "img": "ovh",
      "x": 0.3739,
      "y": 0.6098
     },
     "mockNG": null,
     "page": {
      "ch": "38",
      "pdf": "106"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "EQUIPMENT COOLING switches",
       "val": "NORM",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 655,
         "y": 1372
        },
        "NG": {
         "img": "ngovh",
         "x": 765,
         "y": 692
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the OFF lights are extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "EMERGENCY EXIT LIGHTS",
     "mock": {
      "img": "ovh",
      "x": 0.3978,
      "y": 0.6822
     },
     "mockNG": null,
     "page": {
      "ch": "38",
      "pdf": "106"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "EMERGENCY EXIT LIGHTS switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 697,
         "y": 1535
        },
        "NG": {
         "img": "ngovh",
         "x": 770,
         "y": 755
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the NOT ARMED light is extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Passenger signs",
     "mock": {
      "img": "ovh",
      "x": 0.3921,
      "y": 0.7311
     },
     "mockNG": null,
     "page": {
      "ch": "38",
      "pdf": "106"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Passenger signs",
       "val": "NO SMOKING switch - ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 687,
         "y": 1645
        },
        "NG": {
         "img": "ngovh",
         "x": 771,
         "y": 785
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Passenger signs",
       "val": "FASTEN BELTS switch – ON (during refuelling OFF)",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 687,
         "y": 1645
        },
        "NG": {
         "img": "ngovh",
         "x": 771,
         "y": 785
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Windshield wiper",
     "mock": {
      "img": "ovh",
      "x": 0.3938,
      "y": 0.8689
     },
     "mockNG": {
      "img": "ngovh",
      "x": 0.4495,
      "y": 0.3591
     },
     "page": {
      "ch": "38",
      "pdf": "106"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) Windshield WIPER selector",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 690,
         "y": 1955
        },
        "NG": {
         "img": "ngovh",
         "x": 732,
         "y": 952
        }
       }
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) Windshield WIPER selectors",
       "val": "PARK",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 690,
         "y": 1955
        },
        "NG": {
         "img": "ngovh",
         "x": 732,
         "y": 952
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the windshield wipers are stowed."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "WINDOW HEAT",
     "mock": {
      "img": "ovh",
      "x": 0.5137,
      "y": 0.4187
     },
     "mockNG": null,
     "page": {
      "ch": "38",
      "pdf": "106"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "WINDOW HEAT switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 900,
         "y": 942
        },
        "NG": {
         "img": "ngovh",
         "x": 865,
         "y": 492
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Position switches ON at least 10 minutes before takeoff."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the OVERHEAT lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the ON lights are illuminated (except at high ambient temperatures.)"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "PITOT STATIC / PROBE HEAT",
     "mock": {
      "img": "ovh",
      "x": 0.5023,
      "y": 0.4498
     },
     "mockNG": null,
     "page": {
      "ch": "38–39",
      "pdf": "106–107"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) PITOT STATIC switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 880,
         "y": 1012
        },
        "NG": {
         "img": "ngovh",
         "x": 855,
         "y": 535
        }
       }
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) PROBE HEAT switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 880,
         "y": 1012
        },
        "NG": {
         "img": "ngovh",
         "x": 855,
         "y": 535
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that all lights are illuminated."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "WING ANTI-ICE",
     "mock": {
      "img": "ovh",
      "x": 0.4852,
      "y": 0.552
     },
     "mockNG": null,
     "page": {
      "ch": "39",
      "pdf": "107"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "WING ANTI-ICE switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 850,
         "y": 1242
        },
        "NG": {
         "img": "ngovh",
         "x": 850,
         "y": 635
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the VALVE OPEN lights are extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ENGINE ANTI-ICE",
     "mock": {
      "img": "ovh",
      "x": 0.5571,
      "y": 0.5564
     },
     "mockNG": null,
     "page": {
      "ch": "39",
      "pdf": "107"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ENGINE ANTI-ICE switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 976,
         "y": 1252
        },
        "NG": {
         "img": "ngovh",
         "x": 892,
         "y": 635
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the COWL ANTI-ICE lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the COWL VALVE OPEN lights are extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Hydraulic panel",
     "mock": {
      "img": "ovh",
      "x": 0.5205,
      "y": 0.64
     },
     "mockNG": null,
     "page": {
      "ch": "39",
      "pdf": "107"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Hydraulic panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "ENGINE HYDRAULIC PUMPS switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the LOW PRESSURE lights are illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "ELECTRIC HYDRAULIC PUMPS switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the OVERHEAT lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the LOW PRESSURE lights are illuminated."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Air Conditioning Pneumatics panel",
     "mock": {
      "img": "ovh",
      "x": 0.6884,
      "y": 0.4476
     },
     "mockNG": null,
     "page": {
      "ch": "39–40",
      "pdf": "107–108"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Air Conditioning Pneumatics panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "H",
       "tag": "T:3730,3731,3732,3733,3734,3735,3736,3741",
       "text": "UP-B3730, UP-B3731, UP-B3732, UP-B3733, UP-B3734, UP-B3735, UP-B3736, UP-B3741"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3733,3734,3735,3736,3741",
       "item": "TRIM AIR switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "AIR TEMPERATURE source selector",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "H",
       "tag": "CL+T:3725",
       "text": "CL and UP-B3725"
      },
      {
       "k": "V",
       "tag": "CL+T:3725",
       "text": "Verify that the DUCT OVERHEAT lights are extinguished"
      },
      {
       "k": "H",
       "tag": "T:3730,3731,3732,3733,3734,3735,3736,3741",
       "text": "UP-B3730, UP-B3731, UP-B3732, UP-B3733, UP-B3734, UP-B3735, UP-B3736, UP-B3741"
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3733,3734,3735,3736,3741",
       "text": "Verify that the ZONE TEMP lights are extinguished"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Temperature selector",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the RAM DOOR FULL OPEN lights are illuminated."
      },
      {
       "k": "H",
       "tag": "CL+T:3725",
       "text": "CL and UP-B3725"
      },
      {
       "k": "A",
       "tag": "CL+T:3725",
       "item": "RECIRCULATION FAN switch",
       "val": "AUTO",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "H",
       "tag": "T:3730,3731,3732,3733,3734,3735,3736,3741",
       "text": "UP-B3730, UP-B3731, UP-B3732, UP-B3733, UP-B3734, UP-B3735, UP-B3736, UP-B3741"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3733,3734,3735,3736,3741",
       "item": "RECIRCULATION FAN switches",
       "val": "AUTO",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) Air conditioning PACK switches",
       "val": "One switch AUTO or HIGH, one switch OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) Air conditioning PACK switches",
       "val": "AUTO or HIGH",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) ISOLATION VALVE switch",
       "val": "AUTO",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) ISOLATION VALVE switch",
       "val": "OPEN",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Engine BLEED air switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "APU BLEED air switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1206,
         "y": 1007
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 640
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the DUAL BLEED light is illuminated."
      },
      {
       "k": "H",
       "tag": "CL+T:3725",
       "text": "CL and UP-B3725"
      },
      {
       "k": "V",
       "tag": "CL+T:3725",
       "text": "Verify that the PACK TRIP OFF lights are extinguished."
      },
      {
       "k": "H",
       "tag": "T:3730,3731,3732,3733,3734,3735,3736,3741",
       "text": "UP-B3730, UP-B3731, UP-B3732, UP-B3733, UP-B3734, UP-B3735, UP-B3736, UP-B3741"
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3733,3734,3735,3736,3741",
       "text": "Verify that the PACK lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the WING-BODY OVERHEAT lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the BLEED TRIP OFF lights are extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Cabin pressurization panel",
     "mock": {
      "img": "ovh",
      "x": 0.6906,
      "y": 0.82
     },
     "mockNG": null,
     "page": {
      "ch": "40",
      "pdf": "108"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Cabin pressurization panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1845
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 875
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the AUTO FAIL light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the OFF SCHED DESCENT light is extinguished."
      },
      {
       "k": "A",
       "tag": "",
       "item": "FLIGHT ALTITUDE indicator",
       "val": "Cruise altitude",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1845
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 875
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "LANDING ALTITUDE indicator",
       "val": "Destination field elevation",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1845
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 875
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "CABIN Rate selector (as installed)",
       "val": "Index",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1845
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 875
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "CABIN ALTITUDE (as installed) indicator",
       "val": "200 feet below destination field elevation",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1845
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 875
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "FLT/GRD switch (as installed)",
       "val": "GRD",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1845
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 875
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Pressurization mode selector",
       "val": "AUTO",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1845
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 875
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the STANDBY light (as installed) is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the ALTN light (as installed) is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the MANUAL light is extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Lighting panel",
     "mock": {
      "img": "ovh",
      "x": 0.1427,
      "y": 0.9178
     },
     "mockNG": null,
     "page": {
      "ch": "40",
      "pdf": "108"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Lighting panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 250,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 600,
         "y": 1002
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "LANDING light switches",
       "val": "RETRACT and OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 250,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 600,
         "y": 1002
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "RUNWAY TURNOFF light switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 250,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 600,
         "y": 1002
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "TAXI light switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 250,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 600,
         "y": 1002
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Ignition select switch",
     "mock": {
      "img": "ovh",
      "x": 0.4195,
      "y": 0.9178
     },
     "mockNG": null,
     "page": {
      "ch": "40",
      "pdf": "108"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Ignition select switch",
       "val": "IGN L or R",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 735,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 797,
         "y": 1005
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Alternate the ignition select switch position on subsequent starts. At the base where maintenance support is available or the first leg select R"
      },
      {
       "k": "N",
       "tag": "NG",
       "text": "(for NG only): For the first flight of the day, at airport elevation at or above 2000 feet MSL, if the temperature below 5° C, consider placing the Ignitor select switch to BOTH before starting the engines. This may increase the likelihood of a successful engine start on the first attempt."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ENGINE START switches",
     "mock": {
      "img": "ovh",
      "x": 0.3624,
      "y": 0.9244
     },
     "mockNG": null,
     "page": {
      "ch": "40",
      "pdf": "108"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ENGINE START switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 635,
         "y": 2080
        },
        "NG": {
         "img": "ngovh",
         "x": 780,
         "y": 985
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Lighting panel",
     "mock": {
      "img": "ovh",
      "x": 0.6393,
      "y": 0.9178
     },
     "mockNG": null,
     "page": {
      "ch": "40",
      "pdf": "108"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Lighting panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1120,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 955,
         "y": 1002
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "LOGO light switch",
       "val": "As needed (as installed)",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1120,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 955,
         "y": 1002
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "STROBE light switch (as installed)",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1120,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 955,
         "y": 1002
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "POSITION light switch (as installed)",
       "val": "ON or STEADY",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1120,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 955,
         "y": 1002
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "ANTI-COLLISION light switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1120,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 955,
         "y": 1002
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "WING illumination switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1120,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 955,
         "y": 1002
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "WHEEL WELL light switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1120,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 955,
         "y": 1002
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "Switch OFF after exterior inspection is complete."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "HSI Switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "40",
      "pdf": "108"
     },
     "tag": "T:3721",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(UP-B3721) HSI Switch",
       "val": "NAV or as needed"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "NAV MODE selector",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "40",
      "pdf": "108"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "NAV MODE selector",
       "val": "As needed"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Mode control panel",
     "mock": {
      "img": "ip",
      "x": 0.4965,
      "y": 0.0569
     },
     "mockNG": null,
     "page": {
      "ch": "40–41",
      "pdf": "108–109"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Mode control panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "COURSE(S)",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "FLIGHT DIRECTOR switch(-es)",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Move the switch for the pilot flying to ON first."
      },
      {
       "k": "N",
       "tag": "",
       "text": "If F/O move the switch F/D at Captain Side, it can count as good judgement."
      },
      {
       "k": "A",
       "tag": "",
       "item": "BANK ANGLE",
       "val": "CHECK",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "EFIS control panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "41",
      "pdf": "109"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) EFIS control panel",
       "val": "Set",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175,
         "check": "Метка на EFIS control panel стороны F/O (процедуру выполняет F/O; сторону OM-B не указывает)."
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "MINIMUMS reference selector",
       "val": "RADIO or BARO",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "MINIMUMS selector",
       "val": "Set Engine Failure Flaps Retraction Altitude",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "FLIGHT PATH VECTOR switch",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "METERS switch",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "BAROMETRIC reference selector",
       "val": "IN or HPA",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "BAROMETRIC selector",
       "val": "Set local altimeter setting",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "VOR/ADF switches",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Mode selector",
       "val": "MAP",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "CENTRE switch",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Range selector",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "TRAFFIC switch",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "WEATHER RADAR",
       "val": "Off",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the weather radar indications are not shown on the MAP."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Map switches",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Oxygen (crew mask)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "41–43",
      "pdf": "109–111"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Oxygen",
       "val": "Test and set"
      },
      {
       "k": "H",
       "tag": "CL",
       "text": "CL"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "Oxygen",
       "val": "Test and set"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "H",
       "tag": "CL",
       "text": "UP-B3721, UP-B3722, UP-B3723, UP-B3724, UP-B3729"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "RESET/TEST switch",
       "val": "Slide down and hold"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "RESET/TEST switch",
       "val": "Release"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "Normal/100% selector",
       "val": "100%"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "EMERGENCY/TEST selector",
       "val": "Normal (non-emergency)"
      },
      {
       "k": "H",
       "tag": "NG",
       "text": "NG"
      },
      {
       "k": "H",
       "tag": "T:3725",
       "text": "UP-B3725"
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "Oxygen pressure drop",
       "val": "Test"
      },
      {
       "k": "X",
       "tag": "T:3725",
       "text": "Note the crew oxygen pressure."
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "RESET/TEST switch",
       "val": "Push and hold"
      },
      {
       "k": "V",
       "tag": "T:3725",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "EMERGENCY/Test selector",
       "val": "Push and hold"
      },
      {
       "k": "X",
       "tag": "T:3725",
       "text": "Continue to hold the RESET/TEST switch down and push the EMERGENCY/Test selector for 5 seconds. Verify that the yellow cross shows continuously in the flow indicator."
      },
      {
       "k": "V",
       "tag": "T:3725",
       "text": "Verify that the crew oxygen pressure does not decrease more than 100 psig."
      },
      {
       "k": "V",
       "tag": "T:3725",
       "text": "If the oxygen cylinder valve is not in the full open position, pressure can: decrease rapidly, or decrease more than 100 psig, or increase slowly back to normal."
      },
      {
       "k": "X",
       "tag": "T:3725",
       "text": "Release the RESET/TEST switch and the EMERGENCY/Test selector."
      },
      {
       "k": "V",
       "tag": "T:3725",
       "text": "Verify that the yellow cross does not show in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "Normal/100% switch",
       "val": "100%"
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "Crew oxygen pressure",
       "val": "Check"
      },
      {
       "k": "V",
       "tag": "T:3725",
       "text": "Verify that the pressure is sufficient for dispatch."
      },
      {
       "k": "H",
       "tag": "T:3730,3731,3732,3741",
       "text": "UP-B3730, UP-B3731, UP-B3732, UP-B3741"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Oxygen pressure drop",
       "val": "Test"
      },
      {
       "k": "X",
       "tag": "T:3730,3731,3732,3741",
       "text": "Note the crew oxygen pressure."
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "TEST/RESET switch",
       "val": "Push and hold"
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "EMERGENCY/Test selector",
       "val": "Push and hold"
      },
      {
       "k": "X",
       "tag": "T:3730,3731,3732,3741",
       "text": "Continue to hold the TEST/RESET switch down and push the EMERGENCY/Test selector for 5 seconds. Verify that the yellow cross shows continuously in the flow indicator."
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "Verify that the crew oxygen pressure does not decrease more than 100 psig."
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "If the oxygen cylinder valve is not in the full open position, pressure can: decrease rapidly, or decrease more than 100 psig, or increase slowly back to normal."
      },
      {
       "k": "X",
       "tag": "T:3730,3731,3732,3741",
       "text": "Release the TEST/RESET switch and the EMERGENCY/Test selector. Verify that the yellow cross does not show in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Normal/100% switch",
       "val": "100%"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Crew oxygen pressure",
       "val": "Check"
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "Verify that the pressure is sufficient for dispatch."
      },
      {
       "k": "H",
       "tag": "T:3733,3734,3735,3736",
       "text": "UP-B3733, UP-B3734, UP-B3735, UP-B3736"
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Oxygen pressure drop",
       "val": "Test"
      },
      {
       "k": "X",
       "tag": "T:3733,3734,3735,3736",
       "text": "Note the crew oxygen pressure."
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "TEST/RESET switch",
       "val": "Push and hold"
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Regulator selector",
       "val": "Rotate to EMER"
      },
      {
       "k": "X",
       "tag": "T:3733,3734,3735,3736",
       "text": "Continue to hold the TEST/RESET switch down with the regulator selector in the EMER position for 5 seconds. Verify that the yellow cross shows continuously in the flow indicator."
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "Verify that the crew oxygen pressure does not decrease more than 100 psig."
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "If the oxygen cylinder valve is not in the full open position, pressure can: decrease rapidly, or decrease more than 100 psig, or increase slowly back to normal."
      },
      {
       "k": "X",
       "tag": "T:3733,3734,3735,3736",
       "text": "Release the TEST/RESET switch and rotate the regulator selector to 100%. Verify that the yellow cross does not show in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Crew oxygen pressure",
       "val": "Check"
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "Verify that the pressure is sufficient for dispatch."
      },
      {
       "k": "Q",
       "tag": "CL",
       "text": "«Oxygen …… Test and set» в документе повторяется дважды подряд (до и после заголовка «CL»). Перенесено как в документе."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Marker beacon lights",
     "mock": {
      "img": "ip",
      "x": 0.9791,
      "y": 0.3653
     },
     "mockNG": null,
     "page": {
      "ch": "43",
      "pdf": "111"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) Marker beacon lights",
       "val": "Test",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1972,
         "y": 385
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Clock",
     "mock": {
      "img": "ip",
      "x": 0.9469,
      "y": 0.4649
     },
     "mockNG": null,
     "page": {
      "ch": "43",
      "pdf": "111"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Clock",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1907,
         "y": 490
        },
        "NG": {
         "img": "ngip",
         "x": 1372,
         "y": 1415
        }
       }
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) TIME/DATE pushbutton",
       "val": "UTC time",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1907,
         "y": 490
        },
        "NG": {
         "img": "ngip",
         "x": 1372,
         "y": 1415
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify the date and time are correct."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Display select panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "43",
      "pdf": "111"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) Display select panel",
       "val": "Set",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 1135,
         "y": 1330
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "MAIN PANEL DISPLAY UNITS selector",
       "val": "NORM",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 1135,
         "y": 1330
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "LOWER DISPLAY UNIT selector",
       "val": "NORM",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 1135,
         "y": 1330
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "TAKEOFF CONFIG / CABIN ALTITUDE lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "43",
      "pdf": "111"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "TAKEOFF CONFIG light (if installed and operative)",
       "val": "Verify extinguished",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 992,
         "y": 1351
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "CABIN ALTITUDE light (if installed and operative)",
       "val": "Verify extinguished",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 992,
         "y": 1351
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "CDU",
     "mock": {
      "img": "ip",
      "x": 0.5993,
      "y": 0.74
     },
     "mockNG": null,
     "page": {
      "ch": "43",
      "pdf": "111"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do the Initial Data and Navigation Data steps from the CDU Preflight Procedure and verify that the IRS alignment is complete before checking the flight instruments."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Flight instruments",
     "mock": {
      "img": "ip",
      "x": 0.7249,
      "y": 0.3605
     },
     "mockNG": null,
     "page": {
      "ch": "43–44",
      "pdf": "111–112"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flight instruments",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1460,
         "y": 380,
         "check": "Метка на приборах стороны F/O (сторону OM-B не указывает)."
        },
        "NG": {
         "img": "ngip",
         "x": 1222,
         "y": 1460,
         "check": "Метка на PFD стороны F/O (сторону OM-B не указывает)."
        }
       }
      },
      {
       "k": "X",
       "tag": "CL",
       "text": "(CL) Set the altimeter."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the flight instrument indications are correct."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify speed tape indicates 45."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Airspeed Reference Bugs will be set as shown below: One White Bug at 80 knots. One White Bug at V1 speed. One White Bug at VR speed. One White Bug at V2+15 speed. One White Bug at Flaps UP maneuvering speed."
      },
      {
       "k": "X",
       "tag": "",
       "text": "See Ch. 2.2.27.1 Airspeed Reference Bugs Settings and Altimeters Bug Setting"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that only these flags are shown: TCAS OFF (as installed)"
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) NO VSPD until V–speeds are selected"
      },
      {
       "k": "V",
       "tag": "",
       "text": "expected RDMI flags"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the flight mode annunciations are correct:"
      },
      {
       "k": "N",
       "tag": "",
       "text": "Autothrottle mode and AFDS status are blank until the MCP is set in the Before Start procedure."
      },
      {
       "k": "V",
       "tag": "",
       "text": "autothrottle mode is blank"
      },
      {
       "k": "V",
       "tag": "",
       "text": "pitch mode is blank"
      },
      {
       "k": "V",
       "tag": "",
       "text": "roll mode is blank"
      },
      {
       "k": "V",
       "tag": "",
       "text": "AFDS status is FD"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) Airspeed cursor control",
       "val": "Push",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1460,
         "y": 380
        },
        "NG": {
         "img": "ngip",
         "x": 1222,
         "y": 1460
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Disengage light TEST switch",
     "mock": {
      "img": "ip",
      "x": 0.7234,
      "y": 0.2419
     },
     "mockNG": null,
     "page": {
      "ch": "44",
      "pdf": "112"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Disengage light TEST switch",
       "val": "Hold to 1",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1457,
         "y": 255
        },
        "NG": {
         "img": "ngip",
         "x": 1060,
         "y": 1322
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the A/P light is illuminated steady amber."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the A/T light is illuminated steady amber."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the FMC light is illuminated steady amber."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Disengage light TEST switch",
       "val": "Hold to 2",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1457,
         "y": 255
        },
        "NG": {
         "img": "ngip",
         "x": 1060,
         "y": 1322
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the A/P light is illuminated steady red."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the A/T light is illuminated steady red."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the FMC light is illuminated steady amber"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "HYDRAULIC QUANTITY indicators",
     "mock": {
      "img": "ip",
      "x": 0.5248,
      "y": 0.4459
     },
     "mockNG": null,
     "page": {
      "ch": "44",
      "pdf": "112"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) HYDRAULIC QUANTITY indicators (as installed)",
       "val": "Above RFL",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1057,
         "y": 470,
         "check": "Метка стоит на индикаторах с надписью QTY на правой части приборной панели; что это именно HYDRAULIC QUANTITY, по макету не видно. ⚠ проверить"
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "GROUND PROXIMITY panel",
     "mock": {
      "img": "ip",
      "x": 0.6951,
      "y": 0.6926
     },
     "mockNG": null,
     "page": {
      "ch": "44",
      "pdf": "112"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "GROUND PROXIMITY panel GPWS SYS TEST (verify IRS alignment)",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1400,
         "y": 730
        },
        "NG": {
         "img": "ngip",
         "x": 1080,
         "y": 1595
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "See note below"
      },
      {
       "k": "A",
       "tag": "",
       "item": "FLAP INHIBIT switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1400,
         "y": 730
        },
        "NG": {
         "img": "ngip",
         "x": 1080,
         "y": 1595
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "GEAR INHIBIT switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1400,
         "y": 730
        },
        "NG": {
         "img": "ngip",
         "x": 1080,
         "y": 1595
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "TERRAIN INHIBIT switch (as installed)",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1400,
         "y": 730
        },
        "NG": {
         "img": "ngip",
         "x": 1080,
         "y": 1595
        }
       }
      },
      {
       "k": "H",
       "tag": "T:3721,3722,3723,3724",
       "text": "UP-B3721, UP-B3722, UP-B3723, UP-B3724"
      },
      {
       "k": "V",
       "tag": "T:3721,3722,3723,3724",
       "text": "Verify the INOP light is extinguished."
      },
      {
       "k": "H",
       "tag": "T:3729",
       "text": "UP-B3729"
      },
      {
       "k": "V",
       "tag": "T:3729",
       "text": "Verify the GPWS and TERRAIN INOP lights are extinguished."
      },
      {
       "k": "H",
       "tag": "T:3733",
       "text": "UP-B3733"
      },
      {
       "k": "A",
       "tag": "T:3733",
       "item": "RUNWAY INHIBIT switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1400,
         "y": 730
        },
        "NG": {
         "img": "ngip",
         "x": 1080,
         "y": 1595
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the GROUND PROXIMITY INOP light is extinguished."
      },
      {
       "k": "H",
       "tag": "T:3733",
       "text": "UP-B3733"
      },
      {
       "k": "V",
       "tag": "T:3733",
       "text": "Verify that the RUNWAY INOP light is extinguished"
      },
      {
       "k": "X",
       "tag": "T:3733",
       "text": "The RUNWAY INOP light can be illuminated until the GPS accuracy is adequate for the Runway Awareness and Advisory System requirements."
      },
      {
       "k": "Q",
       "tag": "",
       "text": "«See note below» в документе не указывает, какое именно NOTE имеется в виду. Вероятно, NOTE о GPWS test в конце процедуры (SP.15), но в документе это не сказано."
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Строка «Verify that the GROUND PROXIMITY INOP light is extinguished.» стоит без заголовка борта между двумя блоками UP-B3733. Показано для всех."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Landing gear panel",
     "mock": {
      "img": "ip",
      "x": 0.6291,
      "y": 0.3985
     },
     "mockNG": {
      "img": "ngip",
      "x": 0.5886,
      "y": 0.5551
     },
     "page": {
      "ch": "44",
      "pdf": "112"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Landing gear panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1262,
         "y": 450
        },
        "NG": {
         "img": "ngip",
         "x": 910,
         "y": 1430
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "LANDING GEAR lever",
       "val": "DN",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1262,
         "y": 450
        },
        "NG": {
         "img": "ngip",
         "x": 910,
         "y": 1430
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the green landing gear indicator lights are illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the red landing gear indicator lights are extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ANTISKID switch",
     "mock": {
      "img": "ip",
      "x": 0.5869,
      "y": 0.389
     },
     "mockNG": null,
     "page": {
      "ch": "44",
      "pdf": "112"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ANTISKID switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1182,
         "y": 410
        },
        "NG": {
         "img": "ngip",
         "x": 805,
         "y": 1346,
         "check": "На NG-макете виден только сигнал ANTISKID INOP, самого выключателя ANTISKID нет. Метка у табло. ⚠ проверить"
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the ANTISKID INOP light is extinguished"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "AUTO BRAKE selector",
     "mock": {
      "img": "ip",
      "x": 0.5869,
      "y": 0.4981
     },
     "mockNG": null,
     "page": {
      "ch": "45",
      "pdf": "113"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "AUTO BRAKE selector",
       "val": "RTO",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1182,
         "y": 525
        },
        "NG": {
         "img": "ngip",
         "x": 805,
         "y": 1320
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the AUTO BRAKE DISARM light is extinguished"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "FUEL FLOW switch",
     "mock": {
      "img": "ip",
      "x": 0.4643,
      "y": 0.5503
     },
     "mockNG": null,
     "page": {
      "ch": "45",
      "pdf": "113"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "T:3721",
       "item": "(UP-B3721) FUEL FLOW switch (as installed)",
       "val": "Reset",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 935,
         "y": 580
        },
        "NG": {
         "img": "ngip",
         "x": 720,
         "y": 1337
        }
       }
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) FUEL FLOW switch",
       "val": "RATE",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 935,
         "y": 580
        },
        "NG": {
         "img": "ngip",
         "x": 720,
         "y": 1337
        }
       }
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "Move switch to RESET, then RATE"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Engine indication lights",
     "mock": {
      "img": "ip",
      "x": 0.4965,
      "y": 0.2562
     },
     "mockNG": null,
     "page": {
      "ch": "45",
      "pdf": "113"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) REVERSER UNLOCKED lights",
       "val": "Verify extinguished",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 270
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "(CL) A/T LIM light (as installed)",
       "val": "Verify extinguished",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 270
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "(CL) START VALVE OPEN lights",
       "val": "Verify extinguished",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 270
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "(CL) LOW OIL PRESSURE lights",
       "val": "Verify illuminated",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 270
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "(CL) OIL FILTER BYPASS lights",
       "val": "Verify extinguished",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 270
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Engine instrument primary panel",
     "mock": {
      "img": "ip",
      "x": 0.4643,
      "y": 0.4269
     },
     "mockNG": null,
     "page": {
      "ch": "45",
      "pdf": "113"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) Engine instrument primary panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 935,
         "y": 450
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "N1 manual set knob",
       "val": "Push",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 935,
         "y": 450
        }
       }
      },
      {
       "k": "A",
       "tag": "T:3722,3723,3724,3729",
       "item": "UP-B3722, UP-B3723, UP-B3724, UP-B3729 FUEL USED RESET switch",
       "val": "Push",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 935,
         "y": 450
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Engine instruments",
     "mock": {
      "img": "ip",
      "x": 0.4643,
      "y": 0.4269
     },
     "mockNG": null,
     "page": {
      "ch": "45",
      "pdf": "113"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Engine instruments",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 935,
         "y": 450
        },
        "NG": {
         "img": "ngip",
         "x": 760,
         "y": 1440
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the primary and secondary engine indications show existing conditions."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Verify that no exceedance is shown."
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) Hydraulic quantity indications",
       "val": "Verify RF not shown",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 935,
         "y": 450
        },
        "NG": {
         "img": "ngip",
         "x": 760,
         "y": 1440,
         "check": "Hydraulic quantity на NG показывается на нижнем дисплее (SYS); метка общая с Engine instruments. ⚠ проверить"
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "MFD Cancel/Recall switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "45",
      "pdf": "113"
     },
     "tag": "T:3741",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(UP-B3741) MFD Cancel/Recall switch",
       "val": "Push",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 766,
         "y": 1351
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the autoland status advisory messages are not shown."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "CARGO FIRE panel",
     "mock": {
      "img": "aft",
      "x": 0.4438,
      "y": 0.4757
     },
     "mockNG": null,
     "page": {
      "ch": "45",
      "pdf": "113"
     },
     "tag": "NG+T:3724",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "CARGO FIRE panel(NG and UP-B3724)",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 880
        },
        "NG": {
         "img": "ngped",
         "x": 747,
         "y": 2155
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "This check is needed once per flight day or following a flight crew change."
      },
      {
       "k": "A",
       "tag": "",
       "item": "DETECTOR SELECT switches",
       "val": "NORM",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 880
        },
        "NG": {
         "img": "ngped",
         "x": 747,
         "y": 2155
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "TEST switch",
       "val": "Push",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 880
        },
        "NG": {
         "img": "ngped",
         "x": 747,
         "y": 2155
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the fire warning bell sounds."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the master FIRE WARN lights are illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Master FIRE WARN light",
       "val": "Push",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 880
        },
        "NG": {
         "img": "ngped",
         "x": 747,
         "y": 2155
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the master FIRE WARN lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the fire warning bell cancels."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the FWD and AFT lights stay illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the DETECTOR FAULT light stays extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the green EXTINGUISHER test lights stay illuminated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the DISCH light stays illuminated."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "CARGO FIRE panel / CDSCP",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "45–46",
      "pdf": "113–114"
     },
     "tag": "T:3722,3723,3729",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "CARGO FIRE panel (UP-B3722, UP-B3723, UP-B3729)",
       "val": "Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "CARGO DETECTION SUPPRESSION PANEL",
       "val": "CHECKED"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify the MASTER CAUTION and FIRE WARNING lights are off, and the OVHT/DET LOOP annunciator is off on the Annunciator Panel."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify the CDSCP’s ARM switch is set to AUTO, and that all CDSCP lights and LED’s are out. [If BTL 1’s DSCH light is on, BTL 1 is empty. If the AUTO/MAN DSCH light is on, BTL 2 is empty.]."
      },
      {
       "k": "A",
       "tag": "",
       "item": "PANEL TEST SWITCH",
       "val": "PRESS"
      },
      {
       "k": "X",
       "tag": "",
       "text": "and hold the TEST switch for a minimum of 5 seconds, then release when test sequence is complete. Observe the following:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "The DSCH lights in the BTL 1 PUSH & AUTO/MAN switches are ON. All FAIL LED’s ON at first, then OFF as DET LED’s come ON."
      },
      {
       "k": "V",
       "tag": "",
       "text": "All DET LED’s are ON."
      },
      {
       "k": "V",
       "tag": "",
       "text": "DET LED “ON” means that loop is operational."
      },
      {
       "k": "V",
       "tag": "",
       "text": "DET LED “OFF” means that loop is inoperative."
      },
      {
       "k": "V",
       "tag": "",
       "text": "The FORWARD and AFT Squib LED’s for the Diverter Valve Illuminate."
      },
      {
       "k": "V",
       "tag": "",
       "text": "BTL 1 Squib LED Illuminates."
      },
      {
       "k": "V",
       "tag": "",
       "text": "BTL 2 Squib LED Illuminates."
      },
      {
       "k": "V",
       "tag": "",
       "text": "OVHT/DET Annunciator ON, MASTER CAUTION and FIRE WARNING lights ON."
      },
      {
       "k": "V",
       "tag": "",
       "text": "The FIRE LED on the CDSCP is ON and flashing indicating the timer is operating. AURAL WARNING BELL is ON."
      },
      {
       "k": "N",
       "tag": "",
       "text": "The aural warning MUST be silenced during the test by pressing the BELL CUTOUT/HORN RESET button on the P7 glare shield. If the bell does not silence contact maintenance."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Release the test switch and verify all lights and LED's are out."
      },
      {
       "k": "N",
       "tag": "",
       "text": "If a test is required in flight accomplish the above procedure."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Hollingsead Lower Cargo Fire Suppression",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "46",
      "pdf": "114"
     },
     "tag": "T:3721",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "UP-B3721 For preflight procedures of the Hollingsead Lower Cargo Fire Suppression system see manufacture supplements."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "EFIS control panel",
     "mock": {
      "img": "aft",
      "x": 0.7085,
      "y": 0.6459
     },
     "mockNG": null,
     "page": {
      "ch": "46",
      "pdf": "114"
     },
     "tag": "T:3722,3723,3724,3729",
     "lines": [
      {
       "k": "H",
       "tag": "",
       "text": "UP-B3722, UP-B3723, UP-B3724, UP-B3729"
      },
      {
       "k": "A",
       "tag": "",
       "item": "EFIS control panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Decision height selector",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Mode selector",
       "val": "MAP",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Range selector",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "TRAFFIC switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "WEATHER RADAR",
       "val": "Off",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the weather radar indications are not shown on the MAP."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Map switches",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Radio tuning panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "46",
      "pdf": "114"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) Radio tuning panel",
       "val": "Set",
       "loc": {
        "NG": {
         "img": "ngped",
         "x": 900,
         "y": 2155
        }
       }
      },
      {
       "k": "W",
       "tag": "",
       "text": "Do not key the HF radio while the airplane is being fueled. Injury to personnel or fire can occur."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the OFF light is extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "VHF communications radios",
     "mock": {
      "img": "aft",
      "x": 0.6922,
      "y": 0.4757
     },
     "mockNG": null,
     "page": {
      "ch": "46",
      "pdf": "114"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) VHF communications radios",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 850,
         "y": 880
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "VHF NAVIGATION radios",
     "mock": {
      "img": "aft",
      "x": 0.6922,
      "y": 0.5486
     },
     "mockNG": null,
     "page": {
      "ch": "46",
      "pdf": "114"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "VHF NAVIGATION radios frequency set for departure",
       "val": "Verify AUTO as install",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 850,
         "y": 1015
        },
        "NG": {
         "img": "ngped",
         "x": 900,
         "y": 2212
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "EFIS control panel",
     "mock": {
      "img": "aft",
      "x": 0.7085,
      "y": 0.6459
     },
     "mockNG": null,
     "page": {
      "ch": "46–47",
      "pdf": "114–115"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) EFIS control panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Decision height selector",
       "val": "“-20” or as needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Mode selector",
       "val": "MAP",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Range selector",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "TRAFFIC (TFC) switch (as installed)",
       "val": "TFC",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "WEATHER RADAR",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "When this switch is OFF, the enhanced features of the EGPWS are still operational, but the display of terrain data on the EHSI will be inhibited."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the weather radar indications are not shown on the MAP."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Map switches",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Для UP-B3722, UP-B3723, UP-B3724, UP-B3729 в документе два пункта «EFIS control panel …… Set»: блок с заголовком этих бортов и блок «(CL) EFIS control panel» с другими значениями (Decision height «-20», TRAFFIC «TFC»). Какой из них выполнять на этих бортах, документ не уточняет. Показаны оба."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Audio control panel",
     "mock": {
      "img": "aft",
      "x": 0.6922,
      "y": 0.7595
     },
     "mockNG": null,
     "page": {
      "ch": "47",
      "pdf": "115"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Audio control panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 850,
         "y": 1405
        },
        "NG": {
         "img": "ngped",
         "x": 895,
         "y": 2295
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ADF radios",
     "mock": {
      "img": "aft",
      "x": 0.2117,
      "y": 0.8514
     },
     "mockNG": null,
     "page": {
      "ch": "47",
      "pdf": "115"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ADF radios",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 260,
         "y": 1575
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2375
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "HF radios",
     "mock": {
      "img": "aft",
      "x": 0.4479,
      "y": 0.7486
     },
     "mockNG": null,
     "page": {
      "ch": "47",
      "pdf": "115"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "HF radios (as installed)",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1385
        },
        "NG": {
         "img": "ngped",
         "x": 632,
         "y": 2440
        }
       }
      },
      {
       "k": "W",
       "tag": "",
       "text": "Do not key HF radio while airplane is being fuelled. Injury to personnel or fire may result."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set basic frequency (Stockholm radio) 11.345 kHz or assigned frequency and verify mode selector is in OFF position."
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Частота «11.345 kHz» указана в документе именно так. Проверьте единицы измерения (kHz/MHz) по оригиналу."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "WEATHER RADAR panel",
     "mock": {
      "img": "ip",
      "x": 0.4965,
      "y": 0.6309
     },
     "mockNG": {
      "img": "ngped",
      "x": 0.4916,
      "y": 0.8599
     },
     "page": {
      "ch": "47",
      "pdf": "115"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "WEATHER RADAR panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the weather radar indications are not shown."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Transponder panel",
     "mock": {
      "img": "aft",
      "x": 0.4479,
      "y": 0.6757
     },
     "mockNG": null,
     "page": {
      "ch": "47",
      "pdf": "115"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Transponder panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Code Indicator",
       "val": "2000, or ID (if installed)",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "(The flight ID entry is to duplicate Item 7 of the ICAO Flight Plan for each flight, or the aircraft’s registration if no flight plan is available. A maximum of 8 alphanumeric characters are available for input, and the ID should not contain leading zeroes or hyphens. Normally, Flight ID will consist of the airline’s ICAO 3 letter identifier preceding the flight number, e.g. VSV703, or if unavailable the aircraft’s registration, e.g. UP-B3710)."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Above/ Below switch (as installed)",
       "val": "Above",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Transponder selector",
       "val": "No.1 or No.2 depending who is PF.",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "STABILIZER TRIM override switch",
     "mock": {
      "img": "aft",
      "x": 0.6474,
      "y": 0.9324
     },
     "mockNG": null,
     "page": {
      "ch": "47",
      "pdf": "115"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "STABILIZER TRIM override switch",
       "val": "Guard closed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 795,
         "y": 1725
        },
        "NG": {
         "img": "ngped",
         "x": 855,
         "y": 2510
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Seat",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "47",
      "pdf": "115"
     },
     "tag": "",
     "lines": [
      {
       "k": "W",
       "tag": "",
       "text": "Do not put objects between the seat and the aisle stand. Injury can occur when the seat is adjusted."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Seat",
       "val": "Adjust"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Use the handhold above the forward window for assistance when pulling the seat forward. Do not use the glareshield as damage can occur."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Adjust the seat for optimum eye reference."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify a positive horizontal (fore and aft) seat lock."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Rudder pedals",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "47",
      "pdf": "115"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Rudder pedals",
       "val": "Adjust"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Adjust the rudder pedals to allow full rudder pedal and brake pedal movement."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Turn the rudder pedal adjust crank no faster than approximately one turn per second to avoid damage. Do not apply force to the pedals during adjustment."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Seat belt and shoulder harness",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "48",
      "pdf": "116"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Seat belt and shoulder harness",
       "val": "Adjust"
      }
     ]
    },
    {
     "who": "B",
     "panel": "PREFLIGHT checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "48",
      "pdf": "116"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do the PREFLIGHT checklist on the captain's command."
      },
      {
       "k": "N",
       "tag": "",
       "text": "After light test completed or during Preflight Procedure flow perform GPWS test SP.15, Transponder Test SP.11.1 and weather radar test SP.11.1,."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Transponder Test",
     "mock": {
      "img": "aft",
      "x": 0.4479,
      "y": 0.6757
     },
     "mockNG": null,
     "page": {
      "ch": "48",
      "pdf": "116"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Transponder Test"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Transponder switch",
       "val": "TEST",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      },
      {
       "k": "H",
       "tag": "T:3722,3723,3724,3729",
       "text": "UP-B3722, UP-B3723, UP-B3724, UP-B3729"
      },
      {
       "k": "V",
       "tag": "T:3722,3723,3724,3729",
       "text": "Check that the XPNDR FAIL light illuminates."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check that all code segments illuminate. Verify that no error codes exist."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify “TCAS SYSTEM TEST - OK” aural sounds."
      },
      {
       "k": "Q",
       "tag": "CL",
       "text": "После заголовка «UP-B3722, UP-B3723, UP-B3724, UP-B3729» неясно, где заканчивается его действие (только XPNDR FAIL light или и следующие строки). Остальные строки показаны для всех."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Weather Radar Test",
     "mock": {
      "img": "ip",
      "x": 0.4965,
      "y": 0.6309
     },
     "mockNG": {
      "img": "ngped",
      "x": 0.4916,
      "y": 0.8599
     },
     "page": {
      "ch": "48",
      "pdf": "116"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Weather Radar Test"
      },
      {
       "k": "N",
       "tag": "",
       "text": "Use chapter Limitation: 1 WEATHER RADAR"
      },
      {
       "k": "H",
       "tag": "T:3722,3723,3724",
       "text": "UP-B3722, UP-B3723, UP-B3724"
      },
      {
       "k": "A",
       "tag": "T:3722,3723,3724",
       "item": "EHSI mode selector",
       "val": "Expanded scale mode except PLAN",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195
        }
       }
      },
      {
       "k": "H",
       "tag": "T:3724",
       "text": "UP-B3724"
      },
      {
       "k": "A",
       "tag": "T:3724",
       "item": "STAB switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        }
       }
      },
      {
       "k": "A",
       "tag": "T:3724",
       "item": "TEST",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        }
       }
      },
      {
       "k": "H",
       "tag": "NG+T:3722,3723",
       "text": "UP-B3722, UP-B3723, NG"
      },
      {
       "k": "A",
       "tag": "NG+T:3722,3723",
       "item": "WX radar mode selector",
       "val": "TEST",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "A",
       "tag": "NG+T:3722,3723",
       "item": "WXR",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "F/O (RHS) can switch on WXR of the left pilot if situation is required."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify no fault messages are present."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify test pattern consists of the following colours: Green, Amber, Red, Magenta."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Weather Radar Test (2)",
     "mock": {
      "img": "ip",
      "x": 0.4965,
      "y": 0.6309
     },
     "mockNG": {
      "img": "ngped",
      "x": 0.4916,
      "y": 0.8599
     },
     "page": {
      "ch": "48–49",
      "pdf": "116–117"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Weather Radar Test"
      },
      {
       "k": "C",
       "tag": "",
       "text": "Tests involving radiation of RF energy by the radar antenna must not be made while radar antenna is directed toward nearby large metal objects, during refueling operations or in the vicinity of trucks or containers holding flammable or explosive liquids."
      },
      {
       "k": "N",
       "tag": "NG",
       "text": "when F/O push WHR button on EFIS panel (NG) it can count as good judgement."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Mode selector",
       "val": "TEST",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "GAIN control",
       "val": "AUTO",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Range selector",
       "val": "10",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "BRT control",
       "val": "Desired brightness",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Test pattern",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check presence of test bands."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check alphanumeric legends appear."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check fault annunciations are absent."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Range selector",
       "val": "Select each range",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check test pattern is similar for each range."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Mode selector",
       "val": "As desired",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "Q",
       "tag": "",
       "text": "В документе два подряд блока «Weather Radar Test» с разными шагами; к каким бортам относится второй блок, не указано. Показаны оба для всех."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Ground Proximity Warning System (GPWS) Test",
     "mock": {
      "img": "ip",
      "x": 0.6951,
      "y": 0.6926
     },
     "mockNG": null,
     "page": {
      "ch": "49",
      "pdf": "117"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Ground Proximity Warning System (GPWS) Test"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify IRS alignment is complete."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the guards are closed for all GROUND PROXIMITY INHIBIT switches."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Ground proximity SYS TEST switch",
       "val": "Push momentarily",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1400,
         "y": 730
        },
        "NG": {
         "img": "ngip",
         "x": 1080,
         "y": 1595
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify the following:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "BELOW G/S, PULL UP and GPWS INOP lights illuminate"
      },
      {
       "k": "V",
       "tag": "",
       "text": "EADI (CL) PED (NG) WINDSHEAR message (as installed) shows"
      },
      {
       "k": "V",
       "tag": "",
       "text": "“GLIDESLOPE”, “WHOOP, WHOOP, PULL UP” and “WINDSHEAR” (as installed) aurals sound"
      },
      {
       "k": "N",
       "tag": "",
       "text": "If the test switch is held until the aurals begin, additional GPWS aural warnings are tested."
      },
      {
       "k": "Q",
       "tag": "",
       "text": "В документе «EADI (CL) PED (NG) WINDSHEAR message». «PED» — вероятно опечатка (PFD), но в документе написано «PED». Проверьте по оригиналу."
      }
     ]
    }
   ]
  },
  {
   "id": "pcap",
   "title": "Preflight Procedure – Captain",
   "section": "2.2.14",
   "pages": {
    "ch": "49–55",
    "pdf": "117–123"
   },
   "trigger": [
    "Captain Call “PREFLIGHT Procedure.”"
   ],
   "intro": [
    "The captain normally does this procedure. The first officer may do this procedure if needed.",
    "Captain will advise First Officer for light test and both pilots will observe the lights in a scan flow.",
    "After light test completed or during Scan Flow of Preflight Procedure, F/O will perform GPWS test. SP.15, Transponder Test SP.11.1 and weather radar test SP.11.1",
    "The light test is required before first leg of the flight duty. The fire warning lights shall not be checked during this test. Individual test switches or push to test features shall be used to check the lights which do not illuminate during the light test. Scan flow shall be used to verify that all other lights are flashing or illuminated. And also all system annunciator panel lights shall be verified to illuminate."
   ],
   "who": "Captain (First Officer if needed)",
   "callouts": [
    {
     "who": "C",
     "text": "PREFLIGHT Procedure."
    }
   ],
   "rows": [
    {
     "who": "C",
     "panel": "Lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "49",
      "pdf": "117"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "The instrument crosscheck shall be performed before each sector following IRS alignment."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Lights",
       "val": "TEST",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 795,
         "y": 225
        },
        "NG": {
         "img": "ngip",
         "x": 578,
         "y": 1318
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Master LIGHTS TEST and DIM switch",
       "val": "TEST",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 795,
         "y": 225
        },
        "NG": {
         "img": "ngip",
         "x": 578,
         "y": 1318
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "The fire warning lights are not checked during this test. Use individual test switches or push to test features to check lights which do not illuminate during the light test. Use scan flow to verify that all other lights are flashing or illuminated. Verify that all system annunciator panel lights are illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Master LIGHTS TEST and DIM switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 795,
         "y": 225
        },
        "NG": {
         "img": "ngip",
         "x": 578,
         "y": 1318
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "EFIS control panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "49–50",
      "pdf": "117–118"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) EFIS control panel",
       "val": "Set",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "MINIMUMS reference selector",
       "val": "RADIO or BARO",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "MINIMUMS selector",
       "val": "Set Engine Failure Flaps Retraction Altitude",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "FLIGHT PATH VECTOR switch",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "METERS switch",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "BAROMETRIC reference selector",
       "val": "IN or HPA",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "BAROMETRIC selector",
       "val": "Set local altimeter setting",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "VOR/ADF switches",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Mode selector",
       "val": "MAP",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "CENTRE switch",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Range selector",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "TRAFFIC switch",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "WEATHER RADAR",
       "val": "Off",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the weather radar indications are not shown on the MAP."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Map switches",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "HSI Switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "50",
      "pdf": "118"
     },
     "tag": "T:3721",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(UP-B3721) HSI Switch",
       "val": "NAV or as needed"
      }
     ]
    },
    {
     "who": "C",
     "panel": "NAV MODE selector",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "50",
      "pdf": "118"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) NAV MODE selector",
       "val": "AUTO",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 640,
         "y": 75,
         "check": "Метка на селекторе NAV (FMC / ANS-L / ANS-R) на glareshield стороны Captain. ⚠ проверить"
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Select FMC, ANS-L or ANS-R as needed for navigation system to be used for departure."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Mode control panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "50",
      "pdf": "118"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Mode control panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "COURSE(S)",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "FLIGHT DIRECTOR switch(-es)",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Move the switch for the pilot flying to ON first."
      },
      {
       "k": "N",
       "tag": "",
       "text": "If F/O push move the switch F/D at Captain Side, it can count as good judgement."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Bank angle selector",
       "val": "25 or as needed",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Autopilot DISENGAGE bar",
       "val": "UP",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Oxygen (crew mask)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "50–52",
      "pdf": "118–120"
     },
     "tag": "",
     "lines": [
      {
       "k": "H",
       "tag": "CL",
       "text": "CL"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "Oxygen",
       "val": "Test and set"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "H",
       "tag": "CL",
       "text": "UP-B3721, UP-B3722, UP-B3723, UP-B3724, UP-B3729"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "RESET/TEST switch",
       "val": "Slide down and hold"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "RESET/TEST switch",
       "val": "Release"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "Normal/100% selector",
       "val": "100%"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "EMERGENCY/TEST selector",
       "val": "Normal (non-emergency)"
      },
      {
       "k": "H",
       "tag": "NG",
       "text": "NG"
      },
      {
       "k": "H",
       "tag": "T:3725",
       "text": "UP-B3725"
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "Oxygen pressure drop",
       "val": "Test"
      },
      {
       "k": "X",
       "tag": "T:3725",
       "text": "Note the crew oxygen pressure."
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "RESET/TEST switch",
       "val": "Push and hold"
      },
      {
       "k": "V",
       "tag": "T:3725",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "EMERGENCY/Test selector",
       "val": "Push and hold"
      },
      {
       "k": "X",
       "tag": "T:3725",
       "text": "Continue to hold the RESET/TEST switch down and push the EMERGENCY/Test selector for 5 seconds. Verify that the yellow cross shows continuously in the flow indicator."
      },
      {
       "k": "V",
       "tag": "T:3725",
       "text": "Verify that the crew oxygen pressure does not decrease more than 100 psig."
      },
      {
       "k": "V",
       "tag": "T:3725",
       "text": "If the oxygen cylinder valve is not in the full open position, pressure can: decrease rapidly, or decrease more than 100 psig, or increase slowly back to normal."
      },
      {
       "k": "X",
       "tag": "T:3725",
       "text": "Release the RESET/TEST switch and the EMERGENCY/Test selector. Verify that the yellow cross does not show in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "Normal/100% switch",
       "val": "100%"
      },
      {
       "k": "A",
       "tag": "T:3725",
       "item": "Crew oxygen pressure",
       "val": "Check"
      },
      {
       "k": "V",
       "tag": "T:3725",
       "text": "Verify that the pressure is sufficient for dispatch."
      },
      {
       "k": "H",
       "tag": "T:3730,3731,3732,3741",
       "text": "UP-B3730, UP-B3731, UP-B3732, UP-B3741"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Oxygen pressure drop",
       "val": "TEST"
      },
      {
       "k": "X",
       "tag": "T:3730,3731,3732,3741",
       "text": "Note the crew oxygen pressure."
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "TEST/RESET switch",
       "val": "Push and hold"
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "EMERGENCY/Test selector",
       "val": "Push and hold"
      },
      {
       "k": "X",
       "tag": "T:3730,3731,3732,3741",
       "text": "Continue to hold the TEST/RESET switch down and push the EMERGENCY/Test selector for 5 seconds. Verify that the yellow cross shows continuously in the flow indicator."
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "Verify that the crew oxygen pressure does not decrease more than 100 psig."
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "If the oxygen cylinder valve is not in the full open position, pressure can: decrease rapidly, or decrease more than 100 psig, or increase slowly back to normal."
      },
      {
       "k": "X",
       "tag": "T:3730,3731,3732,3741",
       "text": "Release the TEST/RESET switch and the EMERGENCY/Test selector. Verify that the yellow cross does not show in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Normal/100% switch",
       "val": "100%"
      },
      {
       "k": "A",
       "tag": "T:3730,3731,3732,3741",
       "item": "Crew oxygen pressure",
       "val": "Check"
      },
      {
       "k": "V",
       "tag": "T:3730,3731,3732,3741",
       "text": "Verify that the pressure is sufficient for dispatch."
      },
      {
       "k": "H",
       "tag": "T:3733,3734,3735,3736",
       "text": "UP-B3733, UP-B3734, UP-B3735, UP-B3736"
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Oxygen pressure drop",
       "val": "TEST"
      },
      {
       "k": "X",
       "tag": "T:3733,3734,3735,3736",
       "text": "Note the crew oxygen pressure."
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Oxygen mask",
       "val": "Stowed and doors closed"
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "TEST/RESET switch",
       "val": "Push and hold"
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "Verify that the yellow cross shows momentarily in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Regulator selector",
       "val": "Rotate to EMER"
      },
      {
       "k": "X",
       "tag": "T:3733,3734,3735,3736",
       "text": "Continue to hold the TEST/RESET switch down with the regulator selector in the EMER position for 5 seconds. Verify that the yellow cross shows continuously in the flow indicator."
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "Verify that the crew oxygen pressure does not decrease more than 100 psig."
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "If the oxygen cylinder valve is not in the full open position, pressure can: decrease rapidly, or decrease more than 100 psig, or increase slowly back to normal."
      },
      {
       "k": "X",
       "tag": "T:3733,3734,3735,3736",
       "text": "Release the TEST/RESET switch and rotate the regulator selector to 100%. Verify that the yellow cross does not show in the flow indicator."
      },
      {
       "k": "A",
       "tag": "T:3733,3734,3735,3736",
       "item": "Crew oxygen pressure",
       "val": "Check"
      },
      {
       "k": "V",
       "tag": "T:3733,3734,3735,3736",
       "text": "Verify that the pressure is sufficient for dispatch."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Marker beacon",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "52",
      "pdf": "120"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "T:3721",
       "item": "(UP-B3721) Marker beacon lights",
       "val": "Test",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 75,
         "y": 380
        }
       }
      },
      {
       "k": "A",
       "tag": "T:3722,3723,3724,3729",
       "item": "(UP-B3722, UP-B3723, UP-B3724, UP-B3729) Marker beacon switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 75,
         "y": 380
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Clock",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "52",
      "pdf": "120"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Clock",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 85,
         "y": 500
        },
        "NG": {
         "img": "ngip",
         "x": 165,
         "y": 1420
        }
       }
      },
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) TIME/DATE pushbutton",
       "val": "UTC time",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 85,
         "y": 500
        },
        "NG": {
         "img": "ngip",
         "x": 165,
         "y": 1420
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify the date and time are correct."
      }
     ]
    },
    {
     "who": "C",
     "panel": "NOSE WHEEL STEERING switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "52",
      "pdf": "120"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "NOSE WHEEL STEERING switch",
       "val": "GUARD closed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 155,
         "y": 1475
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Display select panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "52",
      "pdf": "120"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) Display select panel",
       "val": "Set",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 360,
         "y": 1310
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "MAIN PANEL DISPLAY UNITS selector",
       "val": "NORM",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 360,
         "y": 1310
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "LOWER DISPLAY UNIT selector",
       "val": "NORM",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 360,
         "y": 1310
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "TAKEOFF CONFIG / CABIN ALTITUDE lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "52",
      "pdf": "120"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "TAKEOFF CONFIG light (if installed and operative)",
       "val": "Verify extinguished",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 437,
         "y": 1355
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "CABIN ALTITUDE light (if installed and operative)",
       "val": "Verify extinguished",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 437,
         "y": 1355
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "CDU",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "52",
      "pdf": "120"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do the Initial Data and Navigation Data steps from the CDU Preflight Procedure and verify that the IRS alignment completed before checking the flight instruments."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Flight instruments",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "52–53",
      "pdf": "120–121"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flight instruments",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 330,
         "y": 330
        },
        "NG": {
         "img": "ngip",
         "x": 300,
         "y": 1420
        }
       }
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) Airspeed cursor control",
       "val": "Push.",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 330,
         "y": 330
        },
        "NG": {
         "img": "ngip",
         "x": 300,
         "y": 1420
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the flight instrument indications are correct."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that only these flags are shown: TCAS OFF (as installed)"
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) NO VSPD until V–speeds are selected"
      },
      {
       "k": "V",
       "tag": "",
       "text": "expected RDMI flags"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the flight mode annunciations are correct:"
      },
      {
       "k": "N",
       "tag": "",
       "text": "Autothrottle mode and AFDS status are blank until the MCP is set in the Before Start procedure."
      },
      {
       "k": "V",
       "tag": "",
       "text": "autothrottle mode is blank"
      },
      {
       "k": "V",
       "tag": "",
       "text": "pitch mode is blank"
      },
      {
       "k": "V",
       "tag": "",
       "text": "roll mode is blank"
      },
      {
       "k": "V",
       "tag": "NG+T:3722,3723,3724,3729",
       "text": "(NG and UP-B3722, UP-B3723, UP-B3724, UP-B3729) AFDS status is FD"
      },
      {
       "k": "V",
       "tag": "T:3721",
       "text": "(UP-B3721) A/P status is A/P OFF"
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "(NG) Select the map mode"
      },
      {
       "k": "X",
       "tag": "CL",
       "text": "(CL) Set the altimeter."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Disengage light TEST switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "53",
      "pdf": "121"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Disengage light TEST switch",
       "val": "Hold to 1",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 608,
         "y": 250
        },
        "NG": {
         "img": "ngip",
         "x": 546,
         "y": 1312
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the A/P light is illuminated steady amber."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the A/T light is illuminated steady amber."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the FMC light is illuminated steady amber."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Disengage light TEST switch",
       "val": "Hold to 2",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 608,
         "y": 250
        },
        "NG": {
         "img": "ngip",
         "x": 546,
         "y": 1312
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the A/P light is illuminated steady red."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the A/T light is illuminated steady red."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the FMC light is illuminated steady amber."
      }
     ]
    },
    {
     "who": "C",
     "panel": "STAB OUT OF TRIM light",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "53",
      "pdf": "121"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "STAB OUT OF TRIM light",
       "val": "Verify extinguished",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 818,
         "y": 440
        },
        "NG": {
         "img": "ngip",
         "x": 573,
         "y": 1345
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Display select switches (Classic tails)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "53",
      "pdf": "121"
     },
     "tag": "T:3722,3723,3724,3729",
     "lines": [
      {
       "k": "H",
       "tag": "T:3722,3723",
       "text": "UP-B3722, UP-B3723"
      },
      {
       "k": "A",
       "tag": "T:3722,3723",
       "item": "Weather radar display select switch",
       "val": "Off"
      },
      {
       "k": "H",
       "tag": "T:3722,3723,3724",
       "text": "UP-B3722, UP-B3723, UP-B3724"
      },
      {
       "k": "A",
       "tag": "T:3722,3723,3724",
       "item": "Terrain display select switch",
       "val": "As needed"
      },
      {
       "k": "H",
       "tag": "T:3729",
       "text": "UP-B3729"
      },
      {
       "k": "A",
       "tag": "T:3729",
       "item": "Weather radar /Terrain display select switch",
       "val": "Off/As needed"
      },
      {
       "k": "H",
       "tag": "T:3722,3723",
       "text": "UP-B3722, UP-B3723"
      },
      {
       "k": "A",
       "tag": "T:3722,3723",
       "item": "Terrain override display select switch",
       "val": "Lights extinguished"
      }
     ]
    },
    {
     "who": "C",
     "panel": "Standby instruments",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "53",
      "pdf": "121"
     },
     "tag": "CL+T:3725",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL and UP-B3725) Standby instruments",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 700,
         "y": 360
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Standby altimeter",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 700,
         "y": 360
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the flight instrument indications are correct."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that no flags are shown."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Standby horizon",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 700,
         "y": 360
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Gyro caging control",
       "val": "Pull, then release",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 700,
         "y": 360
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Approach mode selector",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 700,
         "y": 360
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the flight instrument indications are correct."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that no flags are shown."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Integrated standby flight display",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "53",
      "pdf": "121"
     },
     "tag": "X:3725",
     "lines": [
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG except UP-B3725) Integrated standby flight display",
       "val": "Set",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 668,
         "y": 1340
        }
       }
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "Verify that the approach mode display is blank."
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "Set the altimeter."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "Verify that the flight instrument indications are correct."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "Verify that no flags or messages are shown."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Standby RMI",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "53",
      "pdf": "121"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Standby RMI",
       "val": "Set"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Select either VOR or ADF."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify only expected flags are shown."
      },
      {
       "k": "Q",
       "tag": "",
       "text": "В документе пункт «Standby RMI» стоит сразу после блока «(NG except UP-B3725) Integrated standby flight display», без пометки CL/NG. Показан для обоих типов."
      }
     ]
    },
    {
     "who": "C",
     "panel": "STAB OUT OF TRIM light",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "STAB OUT OF TRIM light",
       "val": "Verify extinguished",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 818,
         "y": 440
        },
        "NG": {
         "img": "ngip",
         "x": 573,
         "y": 1345
        }
       }
      },
      {
       "k": "Q",
       "tag": "",
       "text": "«STAB OUT OF TRIM light …… Verify extinguished» в документе повторяется дважды: на стр. 53 и стр. 54. Перенесено как в документе."
      }
     ]
    },
    {
     "who": "C",
     "panel": "SPEEDBRAKE lever",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "SPEEDBRAKE lever",
       "val": "DOWN detent",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 330,
         "y": 130
        },
        "NG": {
         "img": "ngped",
         "x": 657,
         "y": 1782
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the SPEED BRAKE DO NOT ARM light is extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the SPEED BRAKE ARMED light is extinguished."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Thrust levers",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Reverse thrust levers",
       "val": "Down",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 370
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 1910
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Forward thrust levers",
       "val": "Closed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 370
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 1910
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "FLAP lever",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "FLAP lever",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 765,
         "y": 270
        },
        "NG": {
         "img": "ngped",
         "x": 857,
         "y": 1875
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set the flap lever to agree with the flap position."
      },
      {
       "k": "V",
       "tag": "T:3729,3730,3731,3732,3741",
       "text": "(UP-B3729, UP-B3730, UP-B3731, UP-B3732, UP-B3741) Verify that the FLAP LOAD RELIEF light is extinguished."
      }
     ]
    },
    {
     "who": "C",
     "panel": "STABILIZER TRIM cutout switches",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "STABILIZER TRIM cutout switches",
       "val": "NORMAL",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 1110,
         "y": 640
        },
        "NG": {
         "img": "ngped",
         "x": 1017,
         "y": 2016
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Engine Fuel Spar Valve Actuator check",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "For NG only: Operational check of the Engine Fuel Spar Valve Actuator."
      },
      {
       "k": "A",
       "tag": "",
       "item": "1 ENGINE START LEVERS",
       "val": "IDLE",
       "loc": {
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2056,
         "check": "Метка у рычагов ENGINE START под РУД на NG-макете. ⚠ проверить"
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify the 1 SPAR VALVE CLOSED light indication illuminates bright and then extinguishes."
      },
      {
       "k": "A",
       "tag": "",
       "item": "1 ENGINE START LEVERS",
       "val": "CUTOFF",
       "loc": {
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2056
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify the 1 SPAR VALVE CLOSED light indication illuminates bright and then dim."
      },
      {
       "k": "X",
       "tag": "",
       "text": "If the test fails (light is not coincide with instructions), notify maintenance."
      },
      {
       "k": "A",
       "tag": "",
       "item": "2 ENGINE START LEVERS",
       "val": "IDLE",
       "loc": {
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2056
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify the 2 SPAR VALVE CLOSED light indication illuminates bright and then extinguishes."
      },
      {
       "k": "A",
       "tag": "",
       "item": "2 ENGINE START LEVERS",
       "val": "CUTOFF",
       "loc": {
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2056
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify the 2 SPAR VALVE CLOSED light indication illuminates bright and then dim."
      },
      {
       "k": "X",
       "tag": "",
       "text": "If the test fails (light is not coincide with instructions), notify maintenance."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Engine start levers",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Engine start levers",
       "val": "CUTOFF",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 520,
         "check": "На Classic-макете рычаги ENGINE START не подписаны; метка у рычагов под РУД. ⚠ проверить"
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2056
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Parking brake",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Parking brake",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 385,
         "y": 610
        },
        "NG": {
         "img": "ngped",
         "x": 683,
         "y": 2042
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the parking brake warning light is illuminated."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Do not assume that the parking brake will prevent airplane movement. Accumulator pressure can be insufficient."
      }
     ]
    },
    {
     "who": "C",
     "panel": "VHF communications radios",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "VHF communications radios",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 230,
         "y": 880
        },
        "NG": {
         "img": "ngped",
         "x": 632,
         "y": 2142
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Radio tuning panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Radio tuning panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 230,
         "y": 880
        },
        "NG": {
         "img": "ngped",
         "x": 632,
         "y": 2142
        }
       }
      },
      {
       "k": "W",
       "tag": "",
       "text": "Do not key the HF radio while the airplane is being fueled. Injury to personnel or fire can occur."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the OFF light is extinguished."
      }
     ]
    },
    {
     "who": "C",
     "panel": "VHF NAVIGATION radios",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54",
      "pdf": "122"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "VHF NAVIGATION radios frequency set for departure",
       "val": "Verify AUTO or as needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 210,
         "y": 1015
        },
        "NG": {
         "img": "ngped",
         "x": 632,
         "y": 2202
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "EFIS control panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "54–55",
      "pdf": "122–123"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) EFIS control panel",
       "val": "Set",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Decision height selector",
       "val": "“-20” or as needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Mode selector",
       "val": "MAP",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Range selector",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "TRAFFIC switch (as installed)",
       "val": "TFC",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      },
      {
       "k": "Q",
       "tag": "",
       "text": "В процедуре Captain «(NG) EFIS control panel …… Set» встречается дважды (стр. 49–50 и стр. 54–55) с разными значениями. Перенесено как в документе."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Audio control panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "55",
      "pdf": "123"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Audio control panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 165,
         "y": 1440
        },
        "NG": {
         "img": "ngped",
         "x": 630,
         "y": 2270
        }
       }
      }
     ]
    },
    {
     "who": "B",
     "panel": "Rudder and Aileron trim",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "55",
      "pdf": "123"
     },
     "tag": "",
     "lines": [
      {
       "k": "W",
       "tag": "",
       "text": "Both pilots awareness must be involved in the following check. Once started, never interrupt the check, failure to return trims to zero can result in airplane loss of control."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Rudder and Aileron trim",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 510,
         "y": 1680
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2465
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Set system B electric HYDRAULIC PUMP switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 510,
         "y": 1680,
         "check": "Пункт «system B electric HYDRAULIC PUMP switch» на overhead; метка оставлена на панели триммеров, на overhead не продублирована."
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2465,
         "check": "Пункт «system B electric HYDRAULIC PUMP switch» на overhead; метка оставлена на панели триммеров, на overhead не продублирована."
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check each trim for freedom of movement then set rudder and aileron trim at zero."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Set system B electric HYDRAULIC PUMP switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 510,
         "y": 1680
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2465
        }
       }
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Пункт «Rudder and Aileron trim» показан как совместный, т.к. в WARNING сказано «Both pilots awareness must be involved»; исполнителя действия OM-B прямо не называет."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Seat",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "55",
      "pdf": "123"
     },
     "tag": "",
     "lines": [
      {
       "k": "W",
       "tag": "",
       "text": "Do not put objects between the seat and the aisle stand. Injury can occur when the seat is adjusted."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Seat",
       "val": "Adjust"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Use the handhold above the forward window for assistance when pulling the seat forward. Do not use the glareshield as damage can occur."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Adjust the seat for optimum eye reference."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify a positive horizontal (fore and aft) seat lock."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Rudder pedals",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "55",
      "pdf": "123"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Rudder pedals",
       "val": "Adjust"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Adjust the rudder pedals to allow full rudder pedal and brake pedal movement."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Turn the rudder pedal adjust crank no faster than approximately one turn per second to avoid damage. Do not apply force to the pedals during adjustment."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Seat belt and shoulder harness",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "55",
      "pdf": "123"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Seat belt and shoulder harness",
       "val": "Adjust"
      }
     ]
    },
    {
     "who": "B",
     "panel": "PREFLIGHT checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "55",
      "pdf": "123"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "After F/O Call “PREFLIGHT PROCEDURE COMPLETED”"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Captain Call “PREFLIGHT CHECKLIST”"
      },
      {
       "k": "K",
       "tag": "",
       "text": "PREFLIGHT PROCEDURE COMPLETED"
      },
      {
       "k": "K",
       "tag": "",
       "text": "PREFLIGHT CHECKLIST"
      }
     ]
    }
   ]
  },
  {
   "id": "bstart",
   "title": "Before Start Procedure",
   "section": "2.2.21",
   "pages": {
    "ch": "62–65",
    "pdf": "130–133"
   },
   "trigger": [
    "Start the Before Start Procedure after all papers are on board",
    "Initiate BEFORE START PROCEDURE only after CDU Pre-flight Procedure – Performance Data steps have done."
   ],
   "intro": [
    "If the oil temperature is below -20 degrees Celsius, pilot must call maintenance personnel to heat up oil. Engine start with cold oil can lead to damage of starter mechanism.",
    "It is necessary to move ENGINE START SWICH to CONT mode for oil temperature check on the ground."
   ],
   "who": "Captain / F/O по колонкам документа (C, F/O, PF)",
   "callouts": [
    {
     "who": "C",
     "text": "BEFORE START PROCEDURE"
    }
   ],
   "rows": [
    {
     "who": "-",
     "panel": "Refuelling",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "62",
      "pdf": "130"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "Refuelling must be completed before Actual ZFW and MAC are entered into FMC."
      }
     ]
    },
    {
     "who": "CFO",
     "panel": "Flight Without Cabin Crew",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "62",
      "pdf": "130"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Flight Without Cabin Crew"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Captain or on the request of Captain, F/O will complete a Safety Check and operate the doors. The Safety Check must be completed prior to push back or taxi."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check that Engineering has completed the Maintenance Checklist."
      },
      {
       "k": "X",
       "tag": "",
       "text": "This is to ensure the Safety Check of cabin, lavatories, galleys prior to push back or taxi:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check that required meals and beverages are on board. Dry ice will be required for chilling meals."
      },
      {
       "k": "V",
       "tag": "",
       "text": "All galley power and cabin systems have been switched off, except when required by the crew."
      },
      {
       "k": "V",
       "tag": "",
       "text": "All galley equipment is stowed, the trolleys are in storage place with brakes activated, containers are stowed, secured."
      },
      {
       "k": "V",
       "tag": "",
       "text": "All hand baggage is stowed in secure manner or closed in overhead lockers. All overhead bins are closed and all stowage compartments are latched."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Seat backs are upright."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Arm-rests are turned down."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Window blinds are opened."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Curtains of the cabin and galleys are secured open."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Lavatories are empty, closed and latched; the toilet lid is down."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Aisle between rows of seats and access to the emergency exits is free of obstructions."
      },
      {
       "k": "V",
       "tag": "",
       "text": "All doors must be closed/latched and armed before engine start or push-back."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Passengers (supernumeraries) are advised to be seated and fastened."
      },
      {
       "k": "A",
       "tag": "",
       "item": "AFT LEFT and RIGHT DOORS",
       "val": "CLOSE"
      },
      {
       "k": "A",
       "tag": "",
       "item": "RED FLAGS on windows of AFT L/R DOORS",
       "val": "Position ACROSS"
      },
      {
       "k": "A",
       "tag": "",
       "item": "ESCAPE SLIDES AFT L/R DOORS",
       "val": "ARM"
      },
      {
       "k": "A",
       "tag": "",
       "item": "FWD LEFT and RIGHT DOORS",
       "val": "CLOSE"
      },
      {
       "k": "A",
       "tag": "",
       "item": "RED FLAGS on windows of FWD L/R DOORS",
       "val": "Position ACROSS"
      },
      {
       "k": "A",
       "tag": "",
       "item": "ESCAPE SLIDES FWD L/R DOORS",
       "val": "ARM"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Captain or F/O will advise that doors are closed and armed."
      }
     ]
    },
    {
     "who": "B",
     "panel": "Takeoff Data calculation (EFB OPT)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "63",
      "pdf": "131"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "Two independent calculations are required when using EFB. This means that each pilot shall perform the whole calculation instead of a single calculation crosschecked by the other crew member, both pilot shall be crosscheck using compare calculation (OPT Performance Take-off page)."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Both Pilots will:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Follow EFB OPT Operational Procedure for Takeoff Data calculation."
      },
      {
       "k": "X",
       "tag": "",
       "text": "When make OPT calculation use next modes:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "THRUST RATING OPTIMUM (if applicable) choose when normal environment conditions or select TO RTG/WINDSHEAR RTG to mitigate weather influence"
      },
      {
       "k": "V",
       "tag": "",
       "text": "FLAP CONFIG choose OPTIMUM when normal environment conditions or FLAP CONFIG 1/5//10/15/25 when TORA is a factor or rough RW or Windshear is expected"
      },
      {
       "k": "N",
       "tag": "",
       "text": "For takeoffs, when conditions permit, consider using larger flap settings to provide shorter takeoff distance. Larger flap settings also provide greater tail clearance."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Flaps 1 and 5 takeoffs have the least clearance. Consider using a larger flap setting for takeoffs and landing at light gross weights."
      },
      {
       "k": "V",
       "tag": "",
       "text": "IMCLB CONFIG choose NONE OR FIXED when normal environment conditions or OPTIMUM when during takeoff TOW In doubt, (there is high temperature, high aerodrome elevation, specific climb gradient during SID is required or combination of this factors)"
      },
      {
       "k": "N",
       "tag": "",
       "text": "If used IMCLB CONFIG OPTIMUM, note to flight log as remark “Takeoff is performed at ImCLB OPTIMUM and airport name”."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Remember that use of IMCLB CONFIG OPTIMUM mode leads to higher V1/Vr/V2 speeds and increase wheels workload!"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Use FMC PERF INIT page 1/2, ZFW entry from OPT W/B calculation or Loadsheet"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Ensure that N1 Thrust target, flap position, V1, VR, V2 on TAKEOFF REF page 1/2 correspond to EFB OPT calculations or applicable RW analysis"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Ensure when using reduced takeoff thrust (ATM) and Fixed Derate Thrust with ATM do not enter on N1 Limit page SEL Temperature more than 55 °C (NG), 50 °C (CL)."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify ZFW from the EFB or loadsheet, enter ZFW line on CDU Performance page and push EXEC key."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Select TAKEOFF REF 1/2 page: enter TO flaps into FLAPS line and MACTOW into CG line, crosscheck FMC and OPT calculation stabilizer takeoff trim setting ."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Enter Derate or/and SEL TEMP for takeoff and takeoff speeds in FMC which was calculated in OPT. Do not enter on N1 Limit page SEL Temperature more than 55 °C (NG), 50 °C (CL)."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check CLB thrust on CLB page CDU and verify value should be lees than R-TO thrust. If more than R-TO choose CLB-1 or CLB-2."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Takeoff Stabilizer Trim Setting depends on TOW, TO Flaps, CG % and TO Thrust. In the LOADSHEET TO STAB TRIM Setting calculation is based on TOW, TO Flaps (1&5), CG % and maximum certified TO Thrust. In the FMC TO STAB TRIM Setting calculation is based on TOW, TO Flaps, CG % and actual TO Thrust (Full Rated or Derated). If Full TO Thrust is used for Takeoff, then Loadsheet and FMC calculated TO STAB TRIM Settings should be the same. When the actual TO Thrust is reduced by Fixed Derate then the Loadsheet and FMC TO STAB TRIM Settings will be different. In this case OPT calculation data shall be used."
      }
     ]
    },
    {
     "who": "-",
     "panel": "Cabin Crew coordination",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Cabin Crew will receive permission from Captain prior to closing doors."
      },
      {
       "k": "V",
       "tag": "",
       "text": "If delay is expected coordinate with Cabin Crew and inform passengers."
      },
      {
       "k": "V",
       "tag": "",
       "text": "If time allows make general PA with greetings and information."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Advise Cabin Crew if short taxi time is expected to ensure sufficient time for pre takeoff announcement and safety demonstration."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "BEFORE START PROCEDURE"
      }
     ]
    },
    {
     "who": "B",
     "panel": "CDU display",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "CDU display",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1207,
         "y": 780
        },
        "NG": {
         "img": "ngip",
         "x": 600,
         "y": 1660
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Normally the PF selects the TAKEOFF REF page."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Normally the PM selects the LEGS page."
      }
     ]
    },
    {
     "who": "B",
     "panel": "N1 bugs",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "N1 bugs",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 935,
         "y": 450
        },
        "NG": {
         "img": "ngip",
         "x": 760,
         "y": 1440
        }
       }
      }
     ]
    },
    {
     "who": "B",
     "panel": "IAS bugs",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "IAS bugs",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 188,
         "y": 377
        },
        "NG": {
         "img": "ngip",
         "x": 300,
         "y": 1420
        }
       }
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Verify that the reference bugs are at V1, VR, V2+15, and flaps up maneuvering speed"
      }
     ]
    },
    {
     "who": "C",
     "panel": "MCP",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "MCP",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "IAS/MACH selector",
       "val": "Set V2",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "RWY heading",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Initial altitude",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Set AUTOTHROTTLE ARM switch",
       "val": "ARM",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "(NG) Arm LNAV/VNAV as needed"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "Taxi and Takeoff briefings",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Taxi and Takeoff briefings",
       "val": "Complete"
      },
      {
       "k": "X",
       "tag": "",
       "text": "The pilot who will do the takeoff does the taxi and takeoff briefings, if not completed before."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Exterior doors",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Exterior doors",
       "val": "Verify closed"
      }
     ]
    },
    {
     "who": "B",
     "panel": "Flight deck windows",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flight deck windows",
       "val": "Closed and locked"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Flight deck door",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flight deck door",
       "val": "Closed and locked",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 830,
         "y": 1765
        },
        "NG": {
         "img": "ngped",
         "x": 930,
         "y": 2510
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the CAB DOOR UNLOCKED/LOCK FAIL light is extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Fuel panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "64",
      "pdf": "132"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Fuel panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 165,
         "y": 1760
        },
        "NG": {
         "img": "ngovh",
         "x": 540,
         "y": 870
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "If the center tank fuel quantity exceeds 1000 pounds/453 kilograms:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "LEFT and RIGHT CENTER FUEL PUMPS switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 165,
         "y": 1760
        },
        "NG": {
         "img": "ngovh",
         "x": 540,
         "y": 870
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the LOW PRESSURE lights illuminate momentarily and then extinguish."
      },
      {
       "k": "V",
       "tag": "",
       "text": "If the LOW PRESSURE light stays illuminated turn off the CENTER FUEL PUMPS switch."
      },
      {
       "k": "A",
       "tag": "",
       "item": "AFT and FORWARD FUEL PUMPS switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 165,
         "y": 1760
        },
        "NG": {
         "img": "ngovh",
         "x": 540,
         "y": 870
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the LOW PRESSURE lights are extinguished."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Hydraulic panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "65",
      "pdf": "133"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Hydraulic panel",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "If push back is needed and nose gear steering lock out pin is not insert:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "System A HYDRAULIC PUMP switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the system A pump LOW PRESSURE lights are illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "System B electric HYDRAULIC PUMP switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the system B electric pump LOW PRESSURE light is extinguished."
      },
      {
       "k": "W",
       "tag": "",
       "text": "Do not pressurize hydraulic system A. Unwanted tow bar movement can occur."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the brake pressure is 2,800 psi minimum."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the system B pressure is 2,800 psi minimum."
      },
      {
       "k": "X",
       "tag": "",
       "text": "If pushback is not needed or nose gear lock out pin is insert:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Electric HYDRAULIC PUMP switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the electric pump LOW PRESSURE lights are extinguished."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the brake pressure is 2,800 psi minimum."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the system A and B pressures are 2,800 psi minimum."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Trim",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "65",
      "pdf": "133"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Trim",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 510,
         "y": 1680
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2465
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check each trim for freedom of movement."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Stabilizer trim",
       "val": "___UNITS",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 380,
         "y": 420
        },
        "NG": {
         "img": "ngped",
         "x": 685,
         "y": 1935,
         "check": "Метка на шкале STAB TRIM у рукоятки триммера. ⚠ проверить"
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set the trim for takeoff."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the trim is in the green band."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Aileron trim",
       "val": "0 units",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 370,
         "y": 1730
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2465
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Rudder trim",
       "val": "0 units",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 510,
         "y": 1680
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2465
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ANTI COLLISION light switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "65",
      "pdf": "133"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ANTI COLLISION light switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1120,
         "y": 2065
        },
        "NG": {
         "img": "ngovh",
         "x": 955,
         "y": 1002
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "65",
      "pdf": "133"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "BEFORE START PROCEDURE COMPLETED"
      }
     ]
    },
    {
     "who": "C",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "65",
      "pdf": "133"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "BEFORE START CHECKLIST"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "BEFORE START CHECKLIST",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "65",
      "pdf": "133"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do the BEFORE START CHECKLIST."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Start, Push Back (Towing) clearance",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "65",
      "pdf": "133"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Flight crew shall only request engine start and/or pushback clearance after confirmation that Ground staff is ready for pushback"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Obtain Start, Push Back (Towing) clearance from ATC"
      }
     ]
    },
    {
     "who": "B",
     "panel": "Call ground",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "65",
      "pdf": "133"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Call ground for Push Back (Towing) and/or engines start"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Transponder",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "65",
      "pdf": "133"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Transponder",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Transponder mode selector",
       "val": "ALT ON",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Transponder mode selector",
       "val": "XPNDR",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "At airports where ground tracking is not available, select STANDBY."
      },
      {
       "k": "N",
       "tag": "",
       "text": "At airports where ATC regulations require start of pushback immediately after receiving the clearance, Before Start Procedure and Before Start Checklist shall be accomplished prior to requesting ATC clearance for push and start."
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Две строки «Transponder mode selector …… ALT ON» и «…… XPNDR» стоят подряд без условия выбора. Перенесено как в документе."
      }
     ]
    }
   ]
  },
  {
   "id": "push",
   "title": "Pushback or Towing Procedure",
   "section": "2.2.22",
   "pages": {
    "ch": "65–67",
    "pdf": "133–135"
   },
   "trigger": [
    "Before the first movement of the aircraft (pushback or towing), the flight crew shall verify that the cabin is secure. SCCM report the information “CABIN READY FOR MOVEMENT” via Interphone and after receiving confirmation from C or F/O “CABIN READY FOR MOVEMENT CONFIRM” first movement can be done."
   ],
   "intro": [
    "If jumpseat is occupied, both pilots must check and be sure that jumpseat occupant use seatbelts and all personal belongings are taken away before commencement of the aircraft movement.",
    "Flight crew shall only request engine start and/or pushback clearance after confirmation that Ground staff is ready for pushback",
    "The Engine Start procedure may be done during pushback or towing.",
    "Do not accomplish a crossbleed start during pushback."
   ],
   "who": "Captain / F/O по колонкам документа",
   "callouts": [
    {
     "who": "CFO",
     "text": "CABIN READY FOR MOVEMENT CONFIRM"
    }
   ],
   "rows": [
    {
     "who": "-",
     "panel": "Cautions",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "66",
      "pdf": "134"
     },
     "tag": "",
     "lines": [
      {
       "k": "C",
       "tag": "",
       "text": "Do not hold or turn the nose wheel steering wheel during pushback or towing. This can damage the nose gear or the tow bar."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Do not use airplane brakes to stop the airplane during pushback or towing. This can damage the nose gear or the tow bar."
      },
      {
       "k": "C",
       "tag": "",
       "text": "When operating on slippery surface, engine start during push back is not recommended due to risk of undesirable aircraft/tow tractor drift. Delay engine start until the end of the push back, setting the Parking Brake and tow bar disconnection."
      }
     ]
    },
    {
     "who": "B",
     "panel": "Confirm with Ground staff",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "66",
      "pdf": "134"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "The following actions, if applicable, must be confirmed between Ground staff and Flight crew before pushback:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Chocks are removed"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Nose wheel steering is depressurized"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Setting of parking brake"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Pressurization of hydraulic systems is configured"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Lifting of the aircraft"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Flight crew shall confirm that Ground staff is ready for pushback and/or engine start before requesting the clearance"
      },
      {
       "k": "V",
       "tag": "",
       "text": "If pushback/towing has to be stopped, the following callout must be made directly to the Ground staff: “STOP PUSHBACK/TOWING”."
      },
      {
       "k": "V",
       "tag": "",
       "text": "During darkness or reduced visibility a torch light/illuminated bat must be used by the Ground staff to improve visibility of the all clear signal. Flight crew shall use the flight deck dome light."
      },
      {
       "k": "V",
       "tag": "",
       "text": "After disconnecting, Ground staff shall show steering lockout pin."
      },
      {
       "k": "K",
       "tag": "",
       "text": "STOP PUSHBACK/TOWING"
      }
     ]
    },
    {
     "who": "C",
     "panel": "Communications with ground handling",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "66–67",
      "pdf": "134–135"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Communications with ground handling (Captain — GROUND CREWMAN):"
      },
      {
       "k": "K",
       "tag": "",
       "text": "Captain: CONFIRM BYPASS PIN INSERT, MAY WE RELEASE PARKING BRAKE?"
      },
      {
       "k": "K",
       "tag": "",
       "text": "GROUND CREWMAN: RELEASE PARKING BRAKE"
      },
      {
       "k": "K",
       "tag": "",
       "text": "Captain: CLEARED TO PUSH, PARKING BRAKE RELEASED."
      },
      {
       "k": "K",
       "tag": "",
       "text": "GROUND CREWMAN: COMMENCING PUSHBACK."
      },
      {
       "k": "K",
       "tag": "",
       "text": "Captain: MAY WE START ENGINE NUMBER TWO?"
      },
      {
       "k": "K",
       "tag": "",
       "text": "GROUND CREWMAN: CLEAR TWO"
      },
      {
       "k": "K",
       "tag": "",
       "text": "Captain: MAY WE START ENGINE NUMBER ONE?"
      },
      {
       "k": "K",
       "tag": "",
       "text": "GROUND CREWMAN: CLEAR ONE"
      },
      {
       "k": "K",
       "tag": "",
       "text": "GROUND CREWMAN: PUSHBACK COMPLETE, SET PARKING BRAKE"
      },
      {
       "k": "K",
       "tag": "",
       "text": "Captain: PARKING BRAKE SET, [CLEARED TO] DISCONNECT TOWBAR AND BYPASS PIN, ADVISE WHEN CLEAR"
      },
      {
       "k": "K",
       "tag": "",
       "text": "GROUND CREWMAN: TOWBAR IS DISCONNECTED, BYPASS PIN IS REMOVED, HAND SIGNALS ON THE LEFT (RIGHT)"
      },
      {
       "k": "K",
       "tag": "",
       "text": "Captain: HAND SIGNALS ON THE LEFT (RIGHT) WITH THE PIN REMOVED"
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Порядок строк таблицы «Communications with ground handling» восстановлен по двум колонкам (Captain / GROUND CREWMAN) при переходе таблицы со стр. 66 на 67. Проверьте очерёдность реплик по оригиналу."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Ground handling personnel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Establish communications with ground handling personnel"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Block Time",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Block Time",
       "val": "Start"
      }
     ]
    },
    {
     "who": "C",
     "panel": "Parking brake",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Set or release the parking brake as directed by ground handling personnel."
      }
     ],
     "loc": {
      "CL": {
       "img": "aft",
       "x": 385,
       "y": 610
      },
      "NG": {
       "img": "ngped",
       "x": 683,
       "y": 2042
      }
     }
    },
    {
     "who": "B",
     "panel": "When pushback or towing is completed",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When pushback or towing is completed:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the tow bar is disconnected."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Nose gear steering lockout pin",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the nose gear steering lockout pin is removed."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "System A HYDRAULIC PUMPS",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "System A HYDRAULIC PUMPS switches",
       "val": "ON.",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the system A pump LOW PRESSURE lights are extinguished"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the system A pressure is 2800 psi minimum."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Start engine number two when clear of potential FOD and ground obstacles."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Taxi clearance must only be requested after the all clear signal is received"
      }
     ]
    }
   ]
  },
  {
   "id": "estart",
   "title": "Engine Start Procedure",
   "section": "2.2.23",
   "pages": {
    "ch": "67–69",
    "pdf": "135–137"
   },
   "trigger": [
    "Call Engine Start Procedure (C)"
   ],
   "intro": [],
   "who": "Captain / F/O по колонкам документа",
   "callouts": [
    {
     "who": "C",
     "text": "Engine Start Procedure"
    }
   ],
   "rows": [
    {
     "who": "-",
     "panel": "Notes",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "CL",
       "text": "(CL) Use Hot Weather operation Engine start procedure when outside temperature ≥ 28° C"
      },
      {
       "k": "N",
       "tag": "",
       "text": "At first start of the day, both engines are to be started on R IGN. (In order to check the AC standby bus.) Alternate L and R, for subsequent starts. Continue the flight using the ignition position used for engine start."
      },
      {
       "k": "N",
       "tag": "NG",
       "text": "(for NG only): For the first flight of the day, at airport elevation at or above 2000 feet MSL, if the temperature below 5° C, consider placing the Ignitor select switch to BOTH before starting the engines. This may increase the likelihood of a successful engine start on the first attempt."
      }
     ]
    },
    {
     "who": "B",
     "panel": "Confirm with Ground staff",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "The following actions, if applicable, must be confirmed between Ground staff and Flight crew before Engine Start:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Chocks are removed"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Setting of parking brake"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Pressurization of hydraulic systems is configured"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Flight crew shall confirm that Ground staff is ready for engine start before requesting the clearance"
      },
      {
       "k": "V",
       "tag": "",
       "text": "During darkness or reduced visibility a torch light/illuminated bat must be used by the Ground staff to improve visibility of the all clear signal. Flight crew shall use the flight deck dome light."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Ground handling",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Establish communications with ground handling personnel"
      },
      {
       "k": "N",
       "tag": "",
       "text": "example of a radio communication between cockpit and ground crewman chapter 2.3.4"
      }
     ]
    },
    {
     "who": "C",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "Engine Start Procedure"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Secondary engine indications",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "67",
      "pdf": "135"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "(NG) Select the secondary engine indications."
      }
     ],
     "loc": {
      "NG": {
       "img": "ngip",
       "x": 773,
       "y": 1662
      }
     }
    },
    {
     "who": "FO",
     "panel": "Air conditioning PACK switches",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68",
      "pdf": "136"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Check Air conditioning PACK switches are",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1100,
         "y": 1462
        },
        "NG": {
         "img": "ngovh",
         "x": 957,
         "y": 717
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Start pressure",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68",
      "pdf": "136"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) Check start pressure",
       "val": "___psi",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1390,
         "check": "Start pressure показан на манометре DUCT PRESS (PSI) на overhead; в OM-B прибор не назван. ⚠ проверить"
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 675
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "The minimum start pressure at sea level is 30 psi decrease the minimum start pressure 0,5 psi for each 1,000 feet above sea level."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Start sequence",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68",
      "pdf": "136"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Start sequence",
       "val": "Announce"
      },
      {
       "k": "K",
       "tag": "",
       "text": "START ENGINE NO __"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ENGINE START switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68",
      "pdf": "136"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ENGINE START switch to",
       "val": "GRD, start clock",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 635,
         "y": 2080
        },
        "NG": {
         "img": "ngovh",
         "x": 780,
         "y": 985
        }
       }
      }
     ]
    },
    {
     "who": "B",
     "panel": "N2 RPM",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68",
      "pdf": "136"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the N2 RPM increases"
      }
     ]
    },
    {
     "who": "C",
     "panel": "Engine start lever",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68",
      "pdf": "136"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When N1 rotation is seen and N2 is at 25%, or (if 25% N2 is not possible), at maximum motoring and a minimum of 20% N2):"
      },
      {
       "k": "N",
       "tag": "",
       "text": "Maximum motoring occurs when N2 acceleration is less than 1% in approximately 5 seconds."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Engine start lever",
       "val": "IDLE",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 520,
         "check": "На Classic-макете рычаги ENGINE START не подписаны. ⚠ проверить"
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2056,
         "check": "Метка у рычагов ENGINE START под РУД. ⚠ проверить"
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Start timing for EGT indications"
      }
     ]
    },
    {
     "who": "B",
     "panel": "Fuel flow and EGT",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68",
      "pdf": "136"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Monitor fuel flow and EGT indications."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ENGINE START switch to OFF",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68",
      "pdf": "136"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) At 46% N2, verify that the ENGINE START switch moves to OFF. If not, move the ENGINE START switch to OFF manually"
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) At 56% N2, verify that the ENGINE START switch moves to OFF. If not, move the ENGINE START switch to OFF manually."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the START VALVE OPEN light extinguishes when the ENGINE START switch moves to OFF."
      },
      {
       "k": "K",
       "tag": "",
       "text": "STARTER CUTOUT"
      }
     ],
     "loc": {
      "CL": {
       "img": "ovh",
       "x": 635,
       "y": 2080
      },
      "NG": {
       "img": "ngovh",
       "x": 780,
       "y": 985
      }
     }
    },
    {
     "who": "B",
     "panel": "Stable idle",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68",
      "pdf": "136"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Monitor N1, N2, EGT, fuel flow and oil pressure for normal indications while the engine accelerates to a stable idle."
      },
      {
       "k": "X",
       "tag": "",
       "text": "After engine is stable at idle, start the other engine."
      }
     ]
    },
    {
     "who": "-",
     "panel": "Starter duty cycle",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68",
      "pdf": "136"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Starter duty cycle:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Do not exceed 2 minutes during each start attempt"
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) A minimum of 10 seconds is needed between start attempts"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) A minimum of 20 seconds is needed between the first and second start attempts"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) A minimum of three minutes is needed between the second and subsequent start attempts."
      }
     ]
    },
    {
     "who": "-",
     "panel": "Normal engine start considerations",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "68–69",
      "pdf": "136–137"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Normal engine start considerations:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "do not move an engine start lever to idle early, a hot start can occur"
      },
      {
       "k": "V",
       "tag": "",
       "text": "keep a hand on the engine start lever while monitoring RPM, EGT and fuel flow until stable"
      },
      {
       "k": "V",
       "tag": "",
       "text": "if fuel is shutoff accidentally (by closing the engine start lever) do not reopen the engine start lever in an attempt to restart the engine"
      },
      {
       "k": "V",
       "tag": "",
       "text": "failure of the ENGINE START switch to stay in GRD until the starter cutout RPM can cause a hot start. Do not re-engage the ENGINE START switch until engine RPM is below 20% N2."
      },
      {
       "k": "V",
       "tag": "",
       "text": "During cold weather starts, oil pressure may temporary exceed the green band or may not show any increase until oil temperature rises. No indication of oil pressure by the time idle RPM is achieved requires an immediate engine shutdown. At low ambient temperatures, a temporary high oil pressure above the green band may be tolerated."
      },
      {
       "k": "V",
       "tag": "",
       "text": "When starting the engines in tailwind conditions, Boeing recommends making a normal start. Expect a longer cranking time to ensure N1 is rotating in the correct direction before moving the start lever. A higher than normal EGT should be expected, yet the same limits and procedures apply."
      }
     ]
    },
    {
     "who": "-",
     "panel": "ABORTED ENGINE START",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "69",
      "pdf": "137"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do the ABORTED ENGINE START checklist for one or more of the following abort start conditions:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "the N1 or N2 does not increase or increases very slowly after the EGT increases"
      },
      {
       "k": "V",
       "tag": "",
       "text": "there is no oil pressure indication by the time that the engine is stable at idle"
      },
      {
       "k": "V",
       "tag": "",
       "text": "the EGT does not increase by 10 seconds (CL), 15 seconds (NG) after the engine start lever is moved to IDLE"
      },
      {
       "k": "V",
       "tag": "",
       "text": "the EGT quickly nears or exceeds the start limit (725ºC)"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Advise Ground staff to disconnect for a visual signal after both engines are stable at idle and push back is completed."
      }
     ]
    }
   ]
  },
  {
   "id": "btaxi",
   "title": "Before Taxi Procedure",
   "section": "2.2.24",
   "pages": {
    "ch": "69–72",
    "pdf": "137–140"
   },
   "trigger": [
    "Call “FLAPS___ BEFORE TAXI PROCEDURE” (C)"
   ],
   "intro": [
    "If needed, review and set up airplane systems according to operating/performance requirements (anti ice, bleed/pack valves etc.), making reference to the Supplementary Procedures section (SP) and answer the checklist according to the actual configuration."
   ],
   "who": "Captain / F/O по колонкам документа",
   "callouts": [
    {
     "who": "C",
     "text": "FLAPS___ BEFORE TAXI PROCEDURE"
    }
   ],
   "rows": [
    {
     "who": "-",
     "panel": "Note",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "69",
      "pdf": "137"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "Following procedure assumes normal airplane configuration and no specific requirements necessary."
      }
     ]
    },
    {
     "who": "-",
     "panel": "TR and GEN indications",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "69",
      "pdf": "137"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Check TR-1, TR-2, TR-3 indications and leave DC meter selector on BAT (CL) AUXBAT (NG) position. TR volt range: 24-30 volts (info only:28-30 normal)"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check GEN-1, GEN-2 indications and leave AC meter selector on GEN-2 position."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Normal indication for GEN AC power: Voltmeter 115+/-5 volts frequency meter – 400+/-10 CPS"
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Исполнитель проверки TR и GEN в OM-B не указан (колонка роли пустая)."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "69",
      "pdf": "137"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "FLAPS___ BEFORE TAXI PROCEDURE"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Flap lever",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "69",
      "pdf": "137"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flap lever",
       "val": "Set takeoff flaps",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 765,
         "y": 270
        },
        "NG": {
         "img": "ngped",
         "x": 857,
         "y": 1875
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Flap extension may be delayed due to snow/slush or de-/anti-icing consideration in accordance with Supplementary Procedure"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "GENERATOR 1 and 2 switches",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "69",
      "pdf": "137"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "GENERATOR 1 and 2 switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 460,
         "y": 1815
        },
        "NG": {
         "img": "ngovh",
         "x": 662,
         "y": 900
        }
       }
      },
      {
       "k": "K",
       "tag": "",
       "text": "GENERATORS ON BUS"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "PROBE / PITOT HEAT",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "69",
      "pdf": "137"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "NG",
       "item": "(NG) PROBE HEAT switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 880,
         "y": 1012
        },
        "NG": {
         "img": "ngovh",
         "x": 855,
         "y": 535
        }
       }
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "(CL) PITOT HEAT switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 880,
         "y": 1012
        },
        "NG": {
         "img": "ngovh",
         "x": 855,
         "y": 535
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "WING ANTI-ICE switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "69–70",
      "pdf": "137–138"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "WING ANTI-ICE switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 850,
         "y": 1242
        },
        "NG": {
         "img": "ngovh",
         "x": 850,
         "y": 635
        }
       }
      },
      {
       "k": "W",
       "tag": "",
       "text": "Ground use of wing Anti-Ice is not intended to replace De-icing, Anti-Icing and Inspection procedures. The leading edge devices, wing, stabilizer, control surfaces, tab surfaces, winglet surfaces, control surface balance panel cavities and other critical airplane components MUST be free of frost, snow and ice. Close inspection just prior to takeoff may be necessary to meet this requirement."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Thin hoarfrost is acceptable on the upper surface of the fuselage provided all vents and ports are clear. Thin hoarfrost is a uniform white deposit of fine crystalline texture, which usually occurs on exposed surfaces on a cold and cloudless night, and which is thin enough to distinguish surface features underneath, such as paint lines, markings or lettering. Takeoff with CSFF (cold- soaked fuel frost) on lower wing surfaces is allowable provided all of the following condition are met: Ambient air temperature is at or above +4°C, +39°F; There is no precipitation or visible moisture (rain, snow, drizzle, or fog with less than 1 mile visibility); Tank fuel temperature is at or above -16°C, or +3°F; All leading edge devices, all control surfaces, tab surfaces, winglet surfaces, and control surface balance panel cavities must be free of snow, ice and frost. If all of the above conditions are not met, takeoff with light coatings of frost, up to 1/8 inch (3 mm) in thickness, on lower wing surfaces due to cold fuel is allowable; however, all leading edge devices, all control surfaces, tab surfaces, winglet surfaces and control surface balance panel cavities must be free of snow, ice and frost. If the frost on the lower surface is greater than 1/8 inch (3 mm) in thickness, all snow, ice and frost on the wings must be removed using appropriate deicing/anti-icing procedures."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Takeoff with CSFF on upper wing surfaces is allowed provided all of the following conditions are met: The CSFF on the wing tank upper surfaces is only within the lines defining the permissible CSFF area with no ice or frost on the leading edges or control surfaces; Ambient air temperature is at or above +4°C, +39°F; There is no precipitation or visible moisture (rain, snow, drizzle, or fog with less than 1 mile visibility); Tank fuel temperature is at or above -16°C, +3°F. If all of the above conditions are not met, all snow, ice and frost on the wings must be removed using appropriate deicing/anti-icing procedures."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ENGINE ANTI-ICE switches",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "70",
      "pdf": "138"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ENGINE ANTI-ICE switches",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 976,
         "y": 1252
        },
        "NG": {
         "img": "ngovh",
         "x": 892,
         "y": 635
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "If needed ENGINE ANTI-ICE switch on ENGINE START CONT switches first."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "HYDRAULIC PUMPS switches",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "70",
      "pdf": "138"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "HYDRAULIC PUMPS switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "PACK switches",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "70",
      "pdf": "138"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "PACK switches",
       "val": "AUTO",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1100,
         "y": 1462
        },
        "NG": {
         "img": "ngovh",
         "x": 957,
         "y": 717
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ISOLATION VALVE switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "70",
      "pdf": "138"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ISOLATION VALVE switch",
       "val": "AUTO",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1445
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 738
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "APU BLEED air switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "70–71",
      "pdf": "138–139"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "APU BLEED air switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1530,
         "check": "APU BLEED на Classic-макете — метка в зоне bleed/pack панели. ⚠ проверить"
        },
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 790,
         "check": "APU BLEED на NG-макете — метка под ISOLATION VALVE в ряду bleed switches. ⚠ проверить"
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "APU serve as backup electrical source for LVTO."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Do not switch APU OFF in case of No Engine Bleed Takeoff."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Do not switch APU OFF in case of LVTO (APU serve as backup electrical source)."
      },
      {
       "k": "N",
       "tag": "",
       "text": "If de-/anti-icing is needed, follow the Adverse Weather Supplementary Procedure. If APU is running, ingestion of de-icing fluid causes objectionable fumes and odors to enter the airplane. Ingestion of snow, slush, ice, or de-/anti-icing fluid can also cause damage to the APU. Operate the APU during de-icing only if necessary. After engine start shut down the APU unless APU operation is necessary. If No Engine Bleed Takeoff procedure is necessary for performance reason and APU is unavailable or if it was running during de-/anti-icing, then Unpressurized Takeoff must be performed."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Crew shall continually monitor the ambient conditions after de-/anti-icing treatment. Holdover Time can be significantly reduced by a number of factors (temperature, wind, jet blast, humidity, heavy precipitations etc.), therefore, the indicated times should be used only in conjunction with a Pre-takeoff Contamination Inspection. This means that if the minimum holdover time expired before the take-off and precipitation occurred at any time after anti-icing procedure was started, a Pre-takeoff Contamination Inspection is mandatory. This inspection is typically conducted by a flight crew member observing the aircraft surfaces from inside the aircraft cabin."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "FLT/GRD switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "71",
      "pdf": "139"
     },
     "tag": "T:3722,3723,3724,3729",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "FLT/GRD switch (UP-B3722, UP-B3723, UP-B3724, UP-B3729)",
       "val": "FLT",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1845
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "APU switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "71",
      "pdf": "139"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "APU switch (after 1 min of cooling (CL)",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 530,
         "y": 2095
        },
        "NG": {
         "img": "ngovh",
         "x": 702,
         "y": 1005
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ENGINE START switches",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "71",
      "pdf": "139"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ENGINE START switches",
       "val": "CONT",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 635,
         "y": 2080
        },
        "NG": {
         "img": "ngovh",
         "x": 780,
         "y": 985
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Engine start levers",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "71",
      "pdf": "139"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Engine start levers",
       "val": "IDLE detent",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 520
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2056
        }
       }
      }
     ]
    },
    {
     "who": "-",
     "panel": "LE FLAPS EXT",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "71",
      "pdf": "139"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "When the flaps and slats are in commanded position verify that the LE FLAPS EXT green light is illuminated and call: “FLAPS ___, GREEN LIGHT”"
      },
      {
       "k": "K",
       "tag": "",
       "text": "FLAPS ___, GREEN LIGHT"
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Кто выполняет проверку LE FLAPS EXT и делает callout «FLAPS ___, GREEN LIGHT», в этом месте OM-B не указано."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Ground personnel and equipment",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "71",
      "pdf": "139"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Ground personnel and equipment is clear",
       "val": "Verify"
      },
      {
       "k": "K",
       "tag": "",
       "text": "FLIGHT CONTROLS CHECK"
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Исполнитель «Ground personnel and equipment is clear …… Verify» и callout «FLIGHT CONTROLS CHECK» в колонке роли не указан; показаны вместе со строкой Flight controls (C)."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Flight controls",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "71",
      "pdf": "139"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flight controls",
       "val": "Check"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Push the MFD SYS switch to display the flight control surface position indications (as installed) on the lower display unit, if desired (NG if installed)"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Make slow and deliberate inputs one direction at a time ."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Move the control wheel and the control column to full travel in both directions and verify"
      },
      {
       "k": "V",
       "tag": "",
       "text": "freedom of movement."
      },
      {
       "k": "V",
       "tag": "",
       "text": "that the controls return to center"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Hold the nose wheel steering wheel during the rudder check to prevent nose wheel movement."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Move the rudder pedals to full travel in both directions and verify:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "freedom of movement."
      },
      {
       "k": "V",
       "tag": "",
       "text": "that the rudder pedals return to center"
      },
      {
       "k": "N",
       "tag": "",
       "text": "During checking Flight Control, FO’s feet should be on the pedals. Check correct radar pedal position. Follow the radar movement and call out any discrepancy."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Lower display unit",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "71",
      "pdf": "139"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "(NG) Blank the lower display unit"
      }
     ],
     "loc": {
      "NG": {
       "img": "ngip",
       "x": 773,
       "y": 1662
      }
     }
    },
    {
     "who": "FO",
     "panel": "WEATHER RADAR",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "71",
      "pdf": "139"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "WEATHER RADAR panel",
       "val": "WX, TILT 5º up",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "WEATHER RADAR switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "Set the weather radar display – it is recommended to set weather radar approx. 5 degrees nose up tilt or use “AUTO” mode as installed."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Verify that the weather radar indications are not shown on the MAP. It means that Weather radar has just already prepared for use but weather radar transmitters are not energized. Postpone the activation of Weather Radar Display switch on EFIS Control panel till Before Takeoff Procedure or when weather situation is required."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "TRANSPONDER",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "TRANSPONDER",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "At airports where ground tracking is not available, select STANDBY."
      },
      {
       "k": "X",
       "tag": "",
       "text": "At airports equipped to track airplanes on the ground, select an active transponder setting, but not a TCAS mode."
      }
     ]
    },
    {
     "who": "B",
     "panel": "RECALL",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "RECALL",
       "val": "Check",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 631,
         "y": 108,
         "check": "RECALL — метка на system annunciator стороны Captain («Captain presses the RECALL»)."
        },
        "NG": {
         "img": "ngip",
         "x": 460,
         "y": 1175,
         "check": "RECALL — метка на system annunciator стороны Captain («Captain presses the RECALL»)."
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Captain presses the RECALL and both pilots verify that all system annunciator panel lights illuminate and then extinguish"
      }
     ]
    },
    {
     "who": "B",
     "panel": "SEAT BELTS AND SHOULDER HARNESSES",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "SEAT BELTS AND SHOULDER HARNESSES",
       "val": "Check Fastened"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Flap extension may be delayed due to snow/slush or de-/anti-icing consideration in accordance with Supplementary Procedure."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "BEFORE TAXI PROCEDURE COMPLETED"
      }
     ]
    },
    {
     "who": "C",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "BEFORE TAXI CHECKLIST"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "BEFORE TAXI CHECKLIST",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do the BEFORE TAXI CHECKLIST"
      }
     ]
    },
    {
     "who": "B",
     "panel": "Ground equipment",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the ground equipment is clear"
      },
      {
       "k": "N",
       "tag": "",
       "text": "Do the configuration for No Engine Bleed Takeoff prior to taxi if Anti-Ice is not required for taxi."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Do the configuration for No Engine Bleed Takeoff prior to lining up before doing the BEFORE TAKEOFF checklist if Anti0ice is required for taxi."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "The F/O switches Off Dome light. Taxi light ON, Turn off lights (as required), APU as required."
      }
     ]
    }
   ]
  },
  {
   "id": "taxi",
   "title": "Taxi Procedure",
   "section": "2.2.25",
   "pages": {
    "ch": "72–74",
    "pdf": "140–142"
   },
   "trigger": [
    "Before the commencement taxi procedure, if pushback or towing is not necessary, the flight crew shall verify that the cabin is secure. SCCM report the information “CABIN READY FOR MOVEMENT” via Interphone and after receiving confirmation from C or F/O “CABIN READY FOR MOVEMENT CONFIRM” first movement can be done."
   ],
   "intro": [
    "If jumpseat is occupied, both pilots must check and be sure that jumpseat occupant use seatbelts and take away all personal belongings before commencement of the taxi procedure."
   ],
   "who": "Captain и F/O (колонки CAPT / FO документа)",
   "callouts": [],
   "rows": [
    {
     "who": "B",
     "panel": "Clear of obstructions",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Receive all clear signals from the marshaller and ensure both sides of aircraft are clear of obstructions."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "LEFT SIDE CLEAR"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "RIGHT SIDE CLEAR"
      },
      {
       "k": "C",
       "tag": "",
       "text": "Do not move aircraft until both pilots check that their area is clear"
      }
     ]
    },
    {
     "who": "C",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "LIGHTS FOR TAXI, APU OFF"
      },
      {
       "k": "X",
       "tag": "",
       "text": "if not needed APU."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "TAXI / RUNWAY TURNOFF lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "TAXI light switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 430,
         "y": 2075
        },
        "NG": {
         "img": "ngovh",
         "x": 660,
         "y": 998
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "RUNWAY TURNOFF light switches",
       "val": "as needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 430,
         "y": 2075
        },
        "NG": {
         "img": "ngovh",
         "x": 660,
         "y": 998
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Parking brake",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Release parking brake and commence taxi."
      }
     ],
     "loc": {
      "CL": {
       "img": "aft",
       "x": 385,
       "y": 610
      },
      "NG": {
       "img": "ngped",
       "x": 683,
       "y": 2042
      }
     }
    },
    {
     "who": "FO",
     "panel": "Off-Block Time",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72",
      "pdf": "140"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Off-Block Time",
       "val": "Start"
      },
      {
       "k": "N",
       "tag": "",
       "text": "Start the Block Time when airplane first moves from its parking place for the purpose of taking off."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Thrust levers",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "72–73",
      "pdf": "140–141"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "Limit brake away thrust as much as possible. BE EASY ON THE THRUST LEVERS WHEN TAXIING."
      },
      {
       "k": "N",
       "tag": "",
       "text": "It is recommended to avoid N1 more than 40%. Initial movement should be straight ahead with nose wheel centered before starting a turn."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Be careful, to achieve the same power setting (for example 40% N1) different thrust lever angles may be needed depending on aircraft type and engines regulation."
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "(NG) Use N1 Command Sectors which display momentary difference between actual N1 and value commanded by thrust lever position."
      }
     ],
     "loc": {
      "CL": {
       "img": "aft",
       "x": 545,
       "y": 370
      },
      "NG": {
       "img": "ngped",
       "x": 760,
       "y": 1910
      }
     }
    },
    {
     "who": "C",
     "panel": "Brakes check",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "73",
      "pdf": "141"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At the beginning of taxiing, in a straight section of the taxi route, the captain should check the brakes by smoothly pressing the pedals. During pushing the brake pedals - make sure of adequate deceleration."
      },
      {
       "k": "K",
       "tag": "",
       "text": "BRAKES CHECK"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Smoothly press the brake pedals and make sure of adequate deceleration."
      },
      {
       "k": "K",
       "tag": "",
       "text": "BRAKES CHECKED"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Call (F/O or RHS pilot)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "73",
      "pdf": "141"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "CHECKED"
      }
     ]
    },
    {
     "who": "-",
     "panel": "Taxi technique",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "73–74",
      "pdf": "141–142"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "It is the F/O's responsibility to complete the checks and procedure to get the aircraft ready for departure while taxiing. If an ATC clearance is obtained while taxiing, the F/O will make the Altitude and transponder changes and ensures the C is aware of the clearance and the changes mentioned above."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Do not be diverted from the primary task of safely taxiing the airplane. The flight crew should avoid all unnecessary activity and duties (including paperwork) that can be accomplished at another time."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Only essential taxiing and departure clearances will be logged during taxi by F/O."
      },
      {
       "k": "X",
       "tag": "",
       "text": "The pilot’s seat and rudder pedals should be adjusted so that it is possible to apply maximum braking with full rudder deflection."
      },
      {
       "k": "X",
       "tag": "",
       "text": "During taxiing, the pilot’s heels should be on the rudder pedals."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Allow time for airplane response to each thrust change."
      },
      {
       "k": "X",
       "tag": "",
       "text": "To break away from the ramp, release the brakes, smoothly increase thrust to the minimum required for the airplane to roll forward, and reduce thrust to idle again. Do not start a turn until sufficient forward speed has been attained to carry the airplane through the turn at idle thrust. Avoid following other airplanes too closely."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Allow the nose gear to overshoot turns to ensure the main gear straddles the taxiway centerline. The nose gear may be displaced from centerline to avoid airport lighting. This enhances passenger comfort. Be aware that the tail can scribe the greater arc during turns than wingtips."
      },
      {
       "k": "X",
       "tag": "",
       "text": "The normal straight-away taxi speed 20 knots & should not exceed approximately 30 knots."
      },
      {
       "k": "X",
       "tag": "",
       "text": "When approaching a turn, speed should be slowed to approximately 10 knots."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Some taxi speeds, usually between 10 and 20 knots, can cause an increase in airplane vibration, especially on rough taxiways. If this occurs, a slight increase or decrease in speed will reduce or eliminate the vibration and increase passenger comfort."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Maintain a positive pressure on the nose steering wheel in both directions to prevent the nose gear from returning to center abruptly. Straight ahead steering and large radius turns may be accomplished with rudder pedal steering only. If nose wheel \"scrubbing\" occurs while turning, reduce steering angle and/or taxi speed. Avoid stopping the airplane in a turn as excessive thrust will be required to start taxiing again. Differential thrust may be required for heavy airplanes during tight turns but should only be used as required to maintain the desired speed in the turn. Center the nose wheel and allow the airplane to roll straight ahead to relieve stress on the main and nose gear structure and oleo strut seals prior to stopping after completing a turn."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Avoid riding the brakes to control taxi speed as brake heat buildup could become excessive. If taxi speed is too high, reduce speed with a steady brake application and then release the brakes to allow them to cool. Continuous braking should be avoided. Allow for decreased braking effectiveness on slick surfaces."
      },
      {
       "k": "X",
       "tag": "",
       "text": "When taxiing on a slick surface at reduced speeds, use of differential engine thrust will assist in maintaining airplane movement through the turn. Differential braking may be more effective than nose wheel steering on very slick surfaces. Reduce speed prior to initiating a turn."
      }
     ]
    }
   ]
  },
  {
   "id": "bto",
   "title": "Before Takeoff Procedure",
   "section": "2.2.26",
   "pages": {
    "ch": "74–76",
    "pdf": "142–144"
   },
   "trigger": [
    "If the taxiways and runways are covered with snow, slush, or ice, consideration should be given to the use of anti-ice. Taxi with the flaps up until entering the active runway for takeoff, then select takeoff flaps and complete the BEFORE TAKEOFF checklist. Plan for a short delay on the runway to complete the before takeoff procedure and to ensure proper engine operation by cross-checking all engine instruments."
   ],
   "intro": [],
   "who": "Captain и F/O (колонки CAPT / F/O документа), PF",
   "callouts": [],
   "rows": [
    {
     "who": "-",
     "panel": "Engine warm-up",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "74",
      "pdf": "142"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Consider engine warm-up recommendations before selecting takeoff thrust."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Engine warm-up requirements:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "run the engines for at least 3 minutes."
      },
      {
       "k": "V",
       "tag": "",
       "text": "verify an increase in engine oil temperature before takeoff."
      }
     ]
    },
    {
     "who": "B",
     "panel": "Complex intersections / HOLD POSITION",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "74",
      "pdf": "142"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At complex intersections, the flight crew should verbally coordinate to be sure that the intersection is correctly identified and that the aircraft is transitioning through the intersection to the correct taxiway. When visually scanning the intersections area, flight crewmembers should verbally inform each other about any potential hazard on taxi route in free form in English or Russian language."
      },
      {
       "k": "X",
       "tag": "",
       "text": "If during taxing \"HOLD POSITION\" instruction received, after stopping, Captain switches off TAXI and RWY TURN OFF lights to give the other aircraft or ground vehicles a clear sign that the aircraft is holding. Switch on TAXI and RWY TURN OFF lights before resuming taxing."
      }
     ]
    },
    {
     "who": "B",
     "panel": "Updated take off data",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "74",
      "pdf": "142"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "If take off data / conditions have changed, or in case of RW / SID change, prepare updated take off data:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Takeoff performance data",
       "val": "Recalculate / Check"
      },
      {
       "k": "A",
       "tag": "",
       "item": "CDU",
       "val": "Load",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1207,
         "y": 780
        },
        "NG": {
         "img": "ngip",
         "x": 600,
         "y": 1660
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "MCP",
       "val": "Set / Check",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 60
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "FLAPS/TRIM",
       "val": "Set / Check",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 765,
         "y": 270
        },
        "NG": {
         "img": "ngped",
         "x": 857,
         "y": 1875
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "SID, TRANSITION",
       "val": "Read / Check"
      },
      {
       "k": "W",
       "tag": "",
       "text": "If any changes in the performance calculations are made, PF and PM must crosscheck the calculated data before CDU load."
      }
     ]
    },
    {
     "who": "B",
     "panel": "Entering the runway",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "74",
      "pdf": "142"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Entering the runway, the pilots will confirm that the runway and approach are clear by calling:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "RIGHT SIDE CLEAR (RUNWAY OCCUPIED or etc.)"
      },
      {
       "k": "K",
       "tag": "",
       "text": "LEFT SIDE CLEAR (AIRCRAFT ON FINAL or etc.)"
      },
      {
       "k": "N",
       "tag": "",
       "text": "When required to modify FMC due to revised clearance, use caution to maintain proper outside vigilance to ensure safe taxiing. The F/O shall make the required entries. The Captain then verifies proper entries."
      },
      {
       "k": "N",
       "tag": "",
       "text": "If no transponder code is assigned, set appropriate standard code (2000)."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "MCP altitude, heading, transponder code",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Set MCP altitude, heading and transponder code if ATC clearance is received or changes while taxiing."
      },
      {
       "k": "N",
       "tag": "",
       "text": "When required to modify FMC due to revised clearance, use caution to maintain proper outside vigilance to ensure safe taxiing. The F/O shall make the required entries. The Captain then verifies proper entries."
      },
      {
       "k": "N",
       "tag": "",
       "text": "If no transponder code is assigned, set appropriate standard code (2000)."
      },
      {
       "k": "Q",
       "tag": "",
       "text": "NOTE «When required to modify FMC…» и «If no transponder code is assigned…» в документе повторяются дважды (стр. 74 и 75). Перенесено как в документе."
      }
     ],
     "loc": {
      "CL": {
       "img": "ip",
       "x": 1000,
       "y": 60
      },
      "NG": {
       "img": "ngip",
       "x": 780,
       "y": 1175
      }
     }
    },
    {
     "who": "C",
     "panel": "Verify entries",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify proper entries."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "Takeoff briefing",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "The pilot who will do the takeoff, completes or updates changes to the takeoff briefing as needed."
      }
     ]
    },
    {
     "who": "B",
     "panel": "Cabin secure",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify that the cabin is secure."
      },
      {
       "k": "X",
       "tag": "",
       "text": "(Senior Cabin Crew Member - SCCM – report the information “CABIN SECURE FOR TAKEOFF” via Interphone) and confirmation by C or F/O “CABIN SECURE CONFIRM”"
      },
      {
       "k": "K",
       "tag": "",
       "text": "CABIN SECURE CONFIRM"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Do not enter the active runway until the cabin has been reported as secured by the cabin crew."
      }
     ]
    },
    {
     "who": "C",
     "panel": "WXR or TERR switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "WXR or TERR switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195,
         "check": "На Classic-макете кнопка WXR на EFIS control panel; отдельной TERR не видно. ⚠ проверить"
        },
        "NG": {
         "img": "ngip",
         "x": 530,
         "y": 1175
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "WXR or TERR switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "WXR or TERR switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 870,
         "y": 1195,
         "check": "На Classic-макете виден только один EFIS control panel; метка общая для Captain и F/O. ⚠ проверить"
        },
        "NG": {
         "img": "ngip",
         "x": 995,
         "y": 1175
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Centre tank fuel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Check the centre tank fuel quantity. Both centre tank fuel pump switches should be OFF for takeoff if centre tank fuel is less than 453 kilograms."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Transponder",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Transponder",
       "val": "TA/RA",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Cabin crew",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Notify the cabin crew to prepare for takeoff:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "CABIN CREW, TAKEOFF POSITION"
      },
      {
       "k": "N",
       "tag": "",
       "text": "This instruction should not be given until entering the runway for Take Off, since it means that from then on, until the “Release to work” signal, the Cabin Attendants shall not leave their seats for any reason. It implies that Takeoff is imminent and that the “Interphone Silence” period is in force."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "Takeoff briefing / displays",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "The PF updates changes to the takeoff briefing as needed."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set the weather radar display as needed. Set the terrain display as needed."
      },
      {
       "k": "N",
       "tag": "",
       "text": "PF shall monitor Weather Radar and PM – Terrain Mode in adverse weather. At other times both pilots shall monitor Terrain up to 10000 feet or MSA, whichever is higher. Use of the Weather Radar may also be useful when departing from airports where bird activity is present."
      }
     ]
    },
    {
     "who": "B",
     "panel": "Line up clearance",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When cleared to line up before entering the departure runway, verify that the runway and runway entry point are correct."
      },
      {
       "k": "N",
       "tag": "",
       "text": "If GPS not installed, or if installed but GPS updating not available, and departing from any position that is not co-incident with runway threshold, you must enter a runway TO SHIFT to ensure that airplane symbol on EFIS Map updates to the actual aircraft position when TOGA is pressed."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Call",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "BEFORE TAKEOFF CHECKLIST"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "BEFORE TAKEOFF CHECKLIST",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do the BEFORE TAKEOFF CHECKLIST"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "STROBE light",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When entering the runway, set the STROBE light switch to ON."
      }
     ],
     "loc": {
      "CL": {
       "img": "ovh",
       "x": 1050,
       "y": 2075
      },
      "NG": {
       "img": "ngovh",
       "x": 928,
       "y": 1002
      }
     }
    },
    {
     "who": "FO",
     "panel": "Runway position",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Update the runway position as needed."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Align",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "75",
      "pdf": "143"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Align the airplane with the runway."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "LANDING lights (F/O or RHP)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "76",
      "pdf": "144"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When cleared for takeoff, set the INBOARD/FIXED LANDING light switches to ON, set the OUTBOARD/RETRACTABLE LANDING light switches as needed."
      }
     ],
     "loc": {
      "CL": {
       "img": "ovh",
       "x": 250,
       "y": 2065
      },
      "NG": {
       "img": "ngovh",
       "x": 600,
       "y": 1002
      }
     }
    },
    {
     "who": "C",
     "panel": "Hand over control",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "76",
      "pdf": "144"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Hand over control of the airplane to PF and call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "YOU HAVE CONTROL"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "Take controls",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "76",
      "pdf": "144"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "PF takes controls and call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "I HAVE CONTROL, READY FOR TAKEOFF"
      }
     ]
    }
   ]
  },
  {
   "id": "to",
   "title": "Takeoff Procedure",
   "section": "2.2.27",
   "pages": {
    "ch": "76–80",
    "pdf": "144–148"
   },
   "trigger": [
    "When cleared for takeoff"
   ],
   "intro": [
    "During takeoff PM shall position his feet and hands for purpose to immediately assume full control of the aircraft if circumstances warrants"
   ],
   "who": "CAPT / FO, затем PF / PM (смена терминологии в документе)",
   "callouts": [],
   "rows": [
    {
     "who": "C",
     "panel": "[General] 2.2.27.1 Setting Initial Stabilized and Takeoff Thrust",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "76",
      "pdf": "144"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Captain always sets initial Stabilized and Takeoff Thrust because it is his responsibility to reject takeoff"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Captain shall start stopwatch elapsed time mode (ET) before pressing TO/GA switches to record flight time"
      },
      {
       "k": "V",
       "tag": "",
       "text": "After Takeoff Thrust is set and verify from CDU Takeoff page"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Captain must take hands off thrust levers at V1"
      },
      {
       "k": "V",
       "tag": "",
       "text": "When FO is PF callout “SET INITIAL THRUST, CHECK ENGINE STABLE” means the Captain may advance the thrust levers to set Initial Stabilized Engine Thrust"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Engine thrust is considered stabilized, when N1 difference between engine one and engine two is 5% or less, and N1 is 40% or more."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Allow the engines to stabilize for more than 2 seconds, before advancing thrust levers to takeoff thrust, may adversely affect takeoff distance.”"
      },
      {
       "k": "V",
       "tag": "",
       "text": "For cold weather operation minimum N1 may be 70%. Refer to Takeoff Procedure in Supplementary Procedures SP.16 Adverse Weather."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "[CAPT is PF] When cleared for takeoff",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "76",
      "pdf": "144"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "RETRACTABLE LANDING light switches or OUTBOARD LANDING light switches (if required) (as installed)",
       "val": "ON"
      },
      {
       "k": "A",
       "tag": "",
       "item": "LANDING light switches or INBOARD LANDING light switches or FIXED LANDING light switches (as installed)",
       "val": "ON"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "TAXI light switch",
       "val": "OFF (CL)"
      }
     ]
    },
    {
     "who": "C",
     "panel": "[CAPT is PF] Initial thrust",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "76",
      "pdf": "144"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "TIMING, SET INITIAL THRUST, CHECK ENGINE STABLE"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Start CHR time on clock"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Advance the thrust levers to approximately 40% N1."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Allow the engines to stabilize."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "[CAPT is PF] Initial thrust",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "76",
      "pdf": "144"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Start the flight time."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Once both engines are stabilized call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "BOTH ENGINES STABILIZED"
      }
     ]
    },
    {
     "who": "C",
     "panel": "[CAPT is PF] Takeoff thrust",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "76–77",
      "pdf": "144–145"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "CHECK TAKEOFF (REDUCED TAKEOFF) THRUST"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Promptly advance the thrust."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Thrust levers to min 70% N1",
       "val": "Advance"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Verify T/O configuration warning not present and without delay:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "TO/GA switch",
       "val": "Push"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "[CAPT is PF] Takeoff thrust",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "77",
      "pdf": "145"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the correct takeoff thrust is set."
      },
      {
       "k": "K",
       "tag": "",
       "text": "N1, TOGA, TAKEOFF (REDUCED TAKEOFF) THRUST IS SET, NORMAL"
      },
      {
       "k": "N",
       "tag": "",
       "text": "NORMAL means that required thrust is set and engine parameters are normal"
      }
     ]
    },
    {
     "who": "C",
     "panel": "[FO is PF] Handover",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "77",
      "pdf": "145"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "YOU HAVE CONTROL"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "[FO is PF] Handover",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "77",
      "pdf": "145"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "I HAVE CONTROL, READY FOR TAKEOFF"
      }
     ]
    },
    {
     "who": "C",
     "panel": "[FO is PF] When cleared for takeoff",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "77",
      "pdf": "145"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "RETRACTABLE LANDING light switches or OUTBOARD LANDING light switches (if required) (as installed)",
       "val": "ON"
      },
      {
       "k": "A",
       "tag": "",
       "item": "LANDING light switches or INBOARD LANDING light switches or FIXED LANDING light switches (as installed)",
       "val": "ON"
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "TAXI light switch",
       "val": "OFF (CL)"
      }
     ]
    },
    {
     "who": "C",
     "panel": "[FO is PF] Initial thrust",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "77",
      "pdf": "145"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Start the flight time."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Advance the thrust levers to approximately 40% N1."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Once both engines are stabilized call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "BOTH ENGINES STABILIZED"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "[FO is PF] Initial thrust",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "77",
      "pdf": "145"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "TIMING, SET INITIAL THRUST, CHECK ENGINE STABLE"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Start CHR time on clock."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the engines are stabilized."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "[FO is PF] Takeoff thrust",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "77",
      "pdf": "145"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "SET TAKEOFF (REDUCED TAKEOFF) THRUST"
      }
     ]
    },
    {
     "who": "C",
     "panel": "[FO is PF] Takeoff thrust",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "77",
      "pdf": "145"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Promptly advance the thrust."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Thrust levers to min 70% N1",
       "val": "Advance"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Verify T/O configuration warning not present and without delay:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "TO/GA switch",
       "val": "Push"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the correct takeoff thrust is set."
      },
      {
       "k": "K",
       "tag": "",
       "text": "N1, TOGA, TAKEOFF (REDUCED TAKEOFF) THRUST IS SET, NORMAL"
      },
      {
       "k": "N",
       "tag": "",
       "text": "NORMAL means that required thrust is set and engine parameters are normal"
      },
      {
       "k": "Q",
       "tag": "",
       "text": "В варианте «When FO is PF» строки «Verify that the correct takeoff thrust is set» и «N1, TOGA … NORMAL» стоят в колонке CAPT (в варианте «When CAPT is PF» — в колонке FO). Перенесено по колонкам документа."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] Takeoff configuration warning",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "77",
      "pdf": "145"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Change of terminology from CAPT/FO to PF/PM"
      },
      {
       "k": "W",
       "tag": "",
       "text": "As thrust levers are advanced an intermittent warning horn (takeoff configuration warning) sounds if the PARKING BRAKE is set, SPEEDBRAKE LEVER is not in the DOWN position, STABILIZER TRIM is not in the green band, FLAPS are not in takeoff position."
      },
      {
       "k": "N",
       "tag": "",
       "text": "For more causes of takeoff configuration warning refer to FCOM/Systems Description/Warning Systems."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Takeoff roll",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Monitor engine instruments during the takeoff."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Call out any abnormal indications."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Adjust takeoff thrust before 60 knots as needed."
      },
      {
       "k": "X",
       "tag": "",
       "text": "During strong headwinds, if the thrust levers do not advance to the planned takeoff thrust by 60 knots, manually advance the thrust levers."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Monitor airspeed and call out any abnormal indication"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Takeoff roll",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Monitor airspeed."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Maintain light forward pressure on the control column."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] 80 knots",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify 80 knots and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "CHECK"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] 80 knots",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "80 KNOTS"
      },
      {
       "k": "X",
       "tag": "",
       "text": "and when FMA Autothrottle annunciator changes to THR HOLD, call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "THROTTLE HOLD"
      },
      {
       "k": "N",
       "tag": "",
       "text": "1: The PM should announce passing 80 knots and the PF should verify that his airspeed indicator is in agreement. The 80 knots calls will be used as airspeed crosscheck, high/low speed regime check and incapacitation call. If the PM is late to call 80 knots then the actual airspeed will be called by any pilots and confirmed by the other pilot. Above 80 knots, relax the forward control column pressure to the neutral position."
      },
      {
       "k": "N",
       "tag": "",
       "text": "2: If the decision is to reject the takeoff, the captain must clearly announce: “REJECT”, immediately start the rejected takeoff maneuver and assume control of the airplane. This callout is responsibility of the Captain only, regardless of his duty as PF or PM."
      },
      {
       "k": "N",
       "tag": "",
       "text": "3: The word “REJECT” implies “I HAVE CONTROL”. There is no other verbal handover of control in case of RTO."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] V1",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify V1 speed."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Captain call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "CONTINUE"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Remove hands from thrust."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] V1",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "CL",
       "text": "When speed approaching V1 (Approx. 5 knots prior to V1) call: “V1” (CL)"
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "Verify the automatic V1 callout or call: “V1” (NG)"
      },
      {
       "k": "K",
       "tag": "",
       "text": "V1"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] VR",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At VR call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "ROTATE"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Monitor airspeed and vertical speed."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] VR",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At VR, rotate toward 15° pitch attitude."
      },
      {
       "k": "X",
       "tag": "",
       "text": "After liftoff, follow F/D commands."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Recommended maximum initial climb attitude is 20° nose up."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Establish a positive rate of climb."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Positive rate",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify a positive rate of climb on the altimeter and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "POSITIVE RATE"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Positive rate",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify a positive rate of climb on the altimeter and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "GEAR UP"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Gear up",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Set the landing gear lever to",
       "val": "UP."
      },
      {
       "k": "X",
       "tag": "",
       "text": "When gear lever is UP and all landing gear lights are extinguished states"
      },
      {
       "k": "K",
       "tag": "",
       "text": "GEAR UP, NO LIGHTS"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] 50 feet",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify FMA changes (NG)"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] 50 feet",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At height 50 feet RA verify LNAV engaged if was previously armed (NG)"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] 400 feet",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Above 400 feet radio altitude, call for a roll mode as needed."
      },
      {
       "k": "A",
       "tag": "CL",
       "item": "LNAV, check EGT",
       "val": "Call (CL)"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] 400 feet",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At height 400 feet RA"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Select or verify the roll mode and check EGT."
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "Verify LNAV engaged, if was previously armed. (NG)"
      },
      {
       "k": "Q",
       "tag": "",
       "text": "В таблице 2.2.27 PF «LNAV, check EGT …… Call (CL)», а в 2.3.2 PF «LNAV» или «HEADING SELECT» без «check EGT». Перенесено по 2.2.27."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] Bank angle",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78",
      "pdf": "146"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At speed V2 to V2 + 15 limit bank angle to 15°."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Reaching V2 + 15 limit bank angle to 30°."
      },
      {
       "k": "X",
       "tag": "",
       "text": "If an immediate turn is necessary after takeoff, start the turn as instructed in SID. Make the turn before initiating flap retraction using V2 + 15 with maximum bank angle 15° below 400 feet and limit maximum bank angle to 25° above 400 feet."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Thrust reduction height",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78–79",
      "pdf": "146–147"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At thrust reduction height, call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "SET CLIMB THRUST"
      },
      {
       "k": "X",
       "tag": "",
       "text": "(CL if automatic thrust reduction function is not installed)"
      },
      {
       "k": "X",
       "tag": "",
       "text": "At thrust reduction height verify that automatic climb thrust is set and reduced and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "N1"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Verify that CLB or R-CLB thrust is set, CLB, CLB-1 or CLB-2 on thrust pannel."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Thrust reduction height",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "78–79",
      "pdf": "146–147"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Push the N1 switch, verifies Thrust Mode Annunciator changes to “N1\", check thrust reduction and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "CLIMB THRUST SET"
      },
      {
       "k": "X",
       "tag": "",
       "text": "(CL if automatic thrust reduction function is not installed)"
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Две колонки на стр. 78–79 перемешаны при переносе страницы («… and reduced and installed)»). Разделение строк между PF и PM восстановлено по смыслу колонок; проверьте по оригиналу."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Acceleration height",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "79",
      "pdf": "147"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At acceleration height, call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "SET FLAPS UP SPEED"
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "If VNAV was armed on the ground - verify acceleration and call"
      },
      {
       "k": "K",
       "tag": "NG",
       "text": "SPEED __ AUTOMATICALLY SET"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Acceleration height",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "79",
      "pdf": "147"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Set the flaps up maneuvering speed and state"
      },
      {
       "k": "K",
       "tag": "",
       "text": "FLAPS UP SPEED SET"
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "If VNAV was armed on the ground – verify acceleration and call: “ACCELERATION” (NG)"
      },
      {
       "k": "K",
       "tag": "NG",
       "text": "ACCELERATION"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Flap retraction",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "79",
      "pdf": "147"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify acceleration."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Call \"FLAPS__\" according to the flap retraction schedule."
      },
      {
       "k": "K",
       "tag": "",
       "text": "FLAPS__"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Flap retraction",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "79",
      "pdf": "147"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify acceleration, proper airspeed for flap setting, set the FLAP lever as directed call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "SPEED CHECKED, FLAPS ___"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Monitor flaps and slats retraction."
      },
      {
       "k": "X",
       "tag": "",
       "text": "When TE Flaps and Leading Edge Devices are on commanded position call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "FLAPS ___, GREEN LIGHT"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Flaps and slats retraction complete",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "79",
      "pdf": "147"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "After flaps and slats retraction is complete check VNAV operation ,"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Call: “VNAV” or “SPEED INTERVENTION, SET SPEED___” (as installed) or “LVL CHG, SET SPEED ___” or check VNAV operation if it was armed on the ground (NG)"
      },
      {
       "k": "K",
       "tag": "",
       "text": "VNAV"
      },
      {
       "k": "K",
       "tag": "",
       "text": "SPEED INTERVENTION, SET SPEED___"
      },
      {
       "k": "K",
       "tag": "",
       "text": "LVL CHG, SET SPEED ___"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Flaps and slats retraction complete",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "79",
      "pdf": "147"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Check VNAV operation or push LVL CHG switch or SPD INTV switch and sett requested speed and state “VNAV SET” or “LVL CHG, SPD ___ SET” or check VNAV operation if it was armed on the ground and call “CHECKED”. (NG)"
      },
      {
       "k": "K",
       "tag": "",
       "text": "VNAV SET"
      },
      {
       "k": "K",
       "tag": "",
       "text": "LVL CHG, SPD ___ SET"
      },
      {
       "k": "K",
       "tag": "NG",
       "text": "CHECKED"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Autopilot engagement",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "79",
      "pdf": "147"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Engage the autopilot only when above the minimum altitude for autopilot engagement."
      },
      {
       "k": "X",
       "tag": "",
       "text": "To support RNAV operations the flight crew may need to be on autopilot sooner to comply with a low RNP (Required Navigation Performance) procedure."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Before autopilot engagement, PF will instruct PM to make appropriate MCP, FMC and NAV Radio selections. Autopilot engagement shall be accomplished by PF and call “AUTOPILOT A ENGAGED” or “AUTOPILOT B ENGAGED”. The PF will take control of the MCP after A/P is engaged"
      },
      {
       "k": "K",
       "tag": "",
       "text": "AUTOPILOT A ENGAGED"
      },
      {
       "k": "K",
       "tag": "",
       "text": "AUTOPILOT B ENGAGED"
      },
      {
       "k": "N",
       "tag": "",
       "text": "To comply with RNAV SID, flight crew may need to be on autopilot as soon as possible to satisfy RNP value."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] After flap retraction is complete",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "79",
      "pdf": "147"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "After flap retraction is complete:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Set or verify that the engine bleeds and air conditioning packs are operating"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Set the OUTBOARD/RETRACTABLE LANDING light switches as needed."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Set the engine start switches as needed"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Set the landing gear lever to OFF after landing gear retraction is complete"
      },
      {
       "k": "V",
       "tag": "T:3721",
       "text": "(UP-B3721) HSI Switches - NAV"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Set the AUTO BRAKE selector to OFF"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Verify VHF NAV – AUTO (or MANUAL if needed)"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] If No Engine Bleed Takeoff was performed",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "79–80",
      "pdf": "147–148"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "If No Engine Bleed Takeoff was performed"
      },
      {
       "k": "X",
       "tag": "",
       "text": "When conditions permit call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "RECONFIGURE THE AIR CONDITIONING SYSTEM"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] If No Engine Bleed Takeoff was performed",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "80",
      "pdf": "148"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Reconfigure the air conditioning system :"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Engine No.2 BLEED air switch",
       "val": "ON"
      },
      {
       "k": "A",
       "tag": "",
       "item": "APU BLEED air switch",
       "val": "OFF"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Engine No.1 BLEED air switch",
       "val": "ON"
      },
      {
       "k": "A",
       "tag": "",
       "item": "ISOLATION VALVE switch",
       "val": "AUTO"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] After Takeoff checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "80",
      "pdf": "148"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "AFTER TAKEOFF CHECKLIST DOWN TO ALTIMETERS"
      },
      {
       "k": "X",
       "tag": "",
       "text": "FMA - Verify proper mode annunciation"
      },
      {
       "k": "X",
       "tag": "",
       "text": "EHSI Range Selection - as required. Select a range to at least view the active waypoint on EHSI"
      },
      {
       "k": "X",
       "tag": "",
       "text": "ND Range Selection - as required. Select a range to at least view the active waypoint on ND"
      },
      {
       "k": "X",
       "tag": "",
       "text": "SELECTED HEADING BUG – should be always positioned over ”Heading Pointer” on the EHSI (ND) to have it readily available for “Heading select”. So, if ATC ask you:” What is your present heading?”, then just by looking at the “Heading Display” on the MCP, you can tell at once."
      },
      {
       "k": "C",
       "tag": "",
       "text": "If Assumed Temperature method Reduced Thrust is being used for Takeoff, the crew should be aware that additional thrust is available and should be used without hesitation if adverse conditions are encountered."
      },
      {
       "k": "N",
       "tag": "",
       "text": "After flaps retraction consider deleting of reduced climb thrust on FMC “N1 Limit” Page for fuel efficiency. Passenger comfort should always be taken in account, especially when takeoff is made on light aircraft."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] After Takeoff checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "80",
      "pdf": "148"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do AFTER TAKEOFF CHECKLIST DOWN TO ALTIMETERS"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Transition altitude",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "80",
      "pdf": "148"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At transition altitude, set and crosscheck the altimeters to standard"
      },
      {
       "k": "K",
       "tag": "",
       "text": "TRANSITION ALTUTIDE"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Reset altimeter to standard pressure (1013,25 hPa)"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check all altimeters are set to standard pressure (1013,25 hPa) and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "STANDARD SET, PASSING ____FEET"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Do AFTER TAKEOFF CHECKLIST ALTIMETERS"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Transition altitude",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "80",
      "pdf": "148"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "ALTIMETERS RESET, SET STANDARD"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Reset altimeter to standard pressure (1013,25 hPa)"
      },
      {
       "k": "N",
       "tag": "",
       "text": "STBY altimeter reset is Captain’s responsibility."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check all altimeters are set to standard pressure (1013,25 hPa) and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "STANDARD SET, PASSING ____FEET"
      },
      {
       "k": "K",
       "tag": "",
       "text": "AFTER TAKEOFF CHECKLIST ALTIMETERS"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Flight level 100 or flight altitude 10000ft MSL",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "80",
      "pdf": "148"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "TEN THOUSAND FEET PROCEDURE"
      },
      {
       "k": "K",
       "tag": "",
       "text": "FL100 PROCEDURE"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Flight level 100 or flight altitude 10000ft MSL",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "80",
      "pdf": "148"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do TEN THOUSAND FEET PROCEDURE/FL100 PROCEDURE"
      }
     ]
    }
   ]
  },
  {
   "id": "cc",
   "title": "Climb and Cruise Procedure",
   "section": "2.2.32",
   "pages": {
    "ch": "88–92",
    "pdf": "156–160"
   },
   "trigger": [
    "Complete the After Takeoff Checklist before starting the Climb and Cruise Procedure."
   ],
   "intro": [],
   "who": "PF / PM",
   "callouts": [],
   "rows": [
    {
     "who": "-",
     "panel": "[General] Climb",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "88",
      "pdf": "156"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "The normal Climb speed below FL 100 is 250 Kts."
      },
      {
       "k": "V",
       "tag": "",
       "text": "PF shall guard the controls (flight controls and thrust levers) after passing 400 feet RA till FL100 while the aircraft is operating with the autopilot engaged. Guarding the controls is defined as: having immediate access to the control wheel, feet positioned on the rudder pedals, and one hand on the thrust levers unless performing necessary flight deck tasks (e.g., MCP selections, selecting landing lights)."
      },
      {
       "k": "V",
       "tag": "",
       "text": "ATC requests to maintain speed higher that 250 Kts below FL100 can be accepted, but not lower that transition altitude or 5000 ft whichever is higher."
      },
      {
       "k": "N",
       "tag": "",
       "text": "While 1000 feet below/above selected ALT/FL vertical speed must be not more than 1000 ft/min. Recommended: while 2000 feet below/above selected ALT/FL vertical speed should not be more than 2000 ft/min."
      },
      {
       "k": "W",
       "tag": "",
       "text": "Any Fuel System Panel or Rudder Trim operation require attention and awareness of both pilots."
      },
      {
       "k": "V",
       "tag": "",
       "text": "All route and performance modifications will be accomplished by the PM and verified by the PF on the EHSI prior to execution."
      },
      {
       "k": "V",
       "tag": "",
       "text": "During autoflight the PF, and during manual flight the PM, should keep the heading marker on the current aircraft heading"
      },
      {
       "k": "V",
       "tag": "",
       "text": "While the cruise portion of any flight usually presents the lowest crew workload, it is emphasized that good cockpit discipline must be maintained at all times to ensure safe and efficient operations."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] 1000 feet to level off",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "88",
      "pdf": "156"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "PM should announce (approx. 1500’ to FL cleared by ATC)."
      },
      {
       "k": "K",
       "tag": "",
       "text": "ONE THOUSAND TO LEVEL OFF"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] During climb and cruise",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "88",
      "pdf": "156"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "During climb and cruise, verify the RNP as needed."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Passing through 10,000 feet or FL 100",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "88",
      "pdf": "156"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Сall"
      },
      {
       "k": "K",
       "tag": "",
       "text": "TEN THOUSAND FEET PROCEDURE"
      },
      {
       "k": "K",
       "tag": "",
       "text": "FL100 PROCEDURE"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Verify acceleration"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Passing through 10,000 feet or FL 100",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "88–89",
      "pdf": "156–157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify acceleration and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "CHECKED"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Do TEN THOUSAND FEET PROCEDURE/FL100 PROCEDURE"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify pressurization is normal"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set the FIXED, TURNOFF, LOGO light switches to OFF."
      },
      {
       "k": "X",
       "tag": "",
       "text": "CHIME ONLY (use as essential), or FASTEN SEAT BELT sign turn off, then on and leave in ON position."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set TERR display as needed"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check VHF 2 is set to 121,5 Mhz"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Switch ON flight deck entry video display."
      }
     ]
    },
    {
     "who": "B",
     "panel": "[PF/PM] Passing through 10,000 feet or FL 100",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "The shoulder harness may be unfastened."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Do not allow the shoulder harness straps to retract quickly. Buckles can pull or damage circuit breakers."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Passing FL100, FL200, FL300",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When passing FL100, FL200, FL300 check Cabin Altitude and Differential Pressure, and announce:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "Passing FL __, pressurization, altimeters check, climb FL __"
      }
     ]
    },
    {
     "who": "B",
     "panel": "[PF/PM] Transition altitude",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At transition altitude, set and crosscheck the altimeters to standard (if not yet complete)."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Before accepting an altitude above optimum, determine that it is, and will continue to be, acceptable as the flight progress under projected conditions of temperature and turbulence."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Fuel low pressure",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "The fuel pumps must be selected OFF at the first indication of fuel low pressure."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] FL260 (before entering RVSM airspace)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Before entering RVSM airspace, crosscheck should be made of the Captain and FO’s altimeters. The CPT’s and FO’s indications should agree to within 200 ft of each other. FL260 crosscheck altimeters altitude, or any other available level before entering RVSM space."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] FL260 (before entering RVSM airspace)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Call altitude difference from FL260 on captain’s (first officer’s) altimeter"
      },
      {
       "k": "K",
       "tag": "",
       "text": "PLUS____FEET"
      },
      {
       "k": "K",
       "tag": "",
       "text": "MINUS___FEET"
      },
      {
       "k": "K",
       "tag": "",
       "text": "ZERO"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] FL260 (before entering RVSM airspace)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "ALTIMETERS CHECK, FLIGHT LEVEL 260 PASSING NOW"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Write down readings of the captain’s, first officer’s and standby altimeters in OFP"
      }
     ]
    },
    {
     "who": "C",
     "panel": "[PF/PM] FL260 (before entering RVSM airspace)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "If altitude difference less than maximum allowable difference, Captain call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "RVSM APPROVED"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Cleared to final cruise level",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When cleared to final cruise level, confirm Pressurization altitude, MCP and FMC FL LEVEL selection are in agreement ( check three times) and call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "FL ___ SET"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Cleared to final cruise level",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "CHECKED"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Approaching FMC cruise altitude / TOC",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89",
      "pdf": "157"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Approaching FMC cruise altitude, verify level off and proper mode/N1 limit annunciation."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Observe that the ECON Cruise Mode is Active at the planned cruise altitude (\"ACT ECON CRZ\" displayed on CDU cruise page, and Thrust Mode Display."
      },
      {
       "k": "X",
       "tag": "",
       "text": "If a Climb Page was previously displayed prior to reaching Cruise Altitude, the Cruise Page automatically appears at top-of-climb, (normally \"ACT ECON CRZ\" Page)."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "CRUISE PROCEDURE"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Approaching FMC cruise altitude / TOC",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "89–90",
      "pdf": "157–158"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Approaching FMC cruise altitude, verify level off and proper mode/N1 limit annunciation."
      },
      {
       "k": "X",
       "tag": "",
       "text": "At TOC:"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Monitoring FMC performance at all times, but especially during the time after takeoff and during approach, is of great importance."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check the TOC time, altimeter’s setting 1013,25 (29,92in) (NG) STD, altitude difference and compliance with RVSM requirements,"
      },
      {
       "k": "X",
       "tag": "",
       "text": "If the difference between Captain’s and Co-Pilot’s altimeter is observed–use FCOM Supplementary Procedures Section10,"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Fuel panel and fuel remaining, update cruise winds on CDU LEG PAGE, check pressurization."
      },
      {
       "k": "A",
       "tag": "",
       "item": "FASTEN BELT sign",
       "val": "AUTO or as required. (Commander responsibility)."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Do CRUISE PROCEDURE."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[General] Notes to climb",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "90",
      "pdf": "158"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "1: Repositioning FASTEN BELT sign during all phases of flight except “TEN THOUSAND FEET PROCEDURE” or “FL100 PROCEDURE” is Commander responsibility. If Commander have a plan to go away from the cockpit (to visit water closed, etc.), he delegate repositioning of FASTEN BELT sign (in case of turbulence, etc.)."
      },
      {
       "k": "N",
       "tag": "",
       "text": "2: To avoid overshooting the assigned altitude/FL during climb, and to minimize spurious TCAS warnings vertical speed should be reduced to 2000 fpm or less when passing 2000 ft below the assigned altitude/FL; should be reduced to 1000 fpm or less when passing 1000 ft below the assigned altitude/FL. This may require engaging V/S mode if flying in LVL CHG or VNAV."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] After reaching cruise FL",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "90",
      "pdf": "158"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Verify proper flight mode and N1 Limit annunciation."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Check captain’s, first officer’s and standby altimeters’ readings. If there is a noticeable difference between the altimeters follow SP.10 Flight Instruments, Displays/Altimeter Difference."
      }
     ]
    },
    {
     "who": "C",
     "panel": "[PF/PM] After reaching cruise FL",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "90",
      "pdf": "158"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At Captain’s discretion:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "FASTEN BELTS selector",
       "val": "As needed (Captain responsibility)."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] After reaching cruise FL",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "90",
      "pdf": "158"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Select “VNAV” pitch mode. Observe that the ECON Cruise Mode is active at the planned cruise altitude (“ACT ECON CRZ” displayed on CDU cruise page, and Thrust Mode Display shows “CRZ”)."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Evaluate the computed and displayed Engine Out capability on the ENG OUT CRZ” page. Check one engine inoperative maximum altitude and engine out speed periodically, but not less than 1 time per 1 hour."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] After reaching cruise FL",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "90",
      "pdf": "158"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Set Above/Normal/Below switch (as installed) on Transponder Panel to Below."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Paperwork such as completion of OFP, Journey Log, ATLB etc., should be done only during periods of low workload. Crew shall remain vigilant of the environment affecting the flight especially in congested areas and/or in adverse weather."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] Cruise procedure",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "90",
      "pdf": "158"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "After level-off, PM shall check and record the engine out/drift down figures and inform PF."
      },
      {
       "k": "V",
       "tag": "",
       "text": "On flights over 1 hour, after TOC, the altimeter readings will be checked and noted on the OFP at one hour intervals for RVSM and fuel checks will be accomplished at 30 min. intervals or over FIR crossing points."
      },
      {
       "k": "V",
       "tag": "",
       "text": "During short flight (less than 1 hour) filling of required data (e.g. Fuel, Time, Flight Level, Engine Out Cruise, RVSM check) should be done at top of climb and top of descent)."
      },
      {
       "k": "V",
       "tag": "",
       "text": "For operations near MAX ALT fly at least 10 knots above lower amber band and use bank angle of 10° or less to prevent from exceeding the current available thrust limit which could result in loss of altitude and/or airspeed. For more detailed information, refer to FCTM Cruise, Maximum Altitude."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Cruise procedure",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "90",
      "pdf": "158"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Check the computed optimum altitude for the displayed cruise mode."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Clearance to change Flight Level should be requested when indicated as optimum in FMC."
      }
     ]
    },
    {
     "who": "B",
     "panel": "[PF/PM] Cruise procedure",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "90",
      "pdf": "158"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Ensure accurate navigation by regular position checks to ensure aircraft is within RNP limits."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Cruise briefing",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "After level off and when time permit PF shall start CRUISE BRIEFING."
      },
      {
       "k": "V",
       "tag": "",
       "text": "The essential part of CRUISE BRIEFING: - Actions in case of engine failure; - Emergency descent actions; - Escape maneuver in case of emergency descent (use OM-C chapter 13 if applicable for current route); - Area along the route, where Grid MORA is more than 10000 feet; - Enroute alternate aerodromes weather according to ETP; - Specific procedures and requirements along the route (entry clearance, communication with Transit, etc.)."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] MORA/Grid MORA 10000 feet or more",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Before entrance to area with MORA/Grid MORA 10000 feet or more:"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] MORA/Grid MORA 10000 feet or more",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "Between enroute points **** and **** MORA/Grid MORA is ___ feet"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] MORA/Grid MORA 10000 feet or more",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "In case of emergency descent initially descent to FL ___"
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] Cleared of area with MORA/Grid MORA 10000 feet or more",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When cleared of area with MORA/Grid MORA 10000 feet or more:"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Cleared of area with MORA/Grid MORA 10000 feet or more",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "After passing enroute point **** MORA/Grid MORA is ___ feet"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Cleared of area with MORA/Grid MORA 10000 feet or more",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "In case of emergency descent initially descent to FL ___"
      }
     ]
    },
    {
     "who": "-",
     "panel": "[General] Cruise",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "Headsets may be taken off (Adjust volume of overhead speaker). Speaker volume should be kept at the minimum usable level adequate to avoid interference with normal crew flight deck conversation, but still ensure reception of relevant communications."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Captain will write cruise engine parameters to the ATLB only once per duty period. During this reading, A/T must be OFF for at least 1 minute in smooth conditions. It should be done at least in 60 minutes after TOC."
      }
     ]
    },
    {
     "who": "B",
     "panel": "[PF/PM] Enroute alternate airport",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Check ETP. Prepare cockpit for current enroute alternate airport."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Cockpit preparation for enroute alternate airport includes at least: Active runway COURSE preselecting; DA/MDA preselecting; If RTE 2 is available, change destination for selected enroute airport and create route to Initial Approach Fix (IAF) for destination enroute airport; QNH preselecting for enroute airport; ILS/VOR frequency preselection on NAV panel for enroute airport; Vref preselect; Setting of autobrakes"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Enroute alternate airport",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Confirm with cabin crew that cabin temperature is comfortable."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Monitor LEGS page."
      },
      {
       "k": "X",
       "tag": "",
       "text": "During flight PM should monitor actual weather for enroute alternate airports."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Enroute alternate airport",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Monitor CRZ and/or PROGRESS page, as needed."
      }
     ]
    },
    {
     "who": "B",
     "panel": "[PF/PM] Enroute alternate airport",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "91",
      "pdf": "159"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Ensure accurate navigation by regular position checks to ensure aircraft is within RNP limits."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[General] Communications and leaving the cockpit",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "92",
      "pdf": "160"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "All NON-ATC related communications i.e. messages to “Transit”, WX requests, etc., will normally be carried out by PM. This will ensure PF is alert for any immediate ATC instructions. PM will advice PF before ceasing any ATC communication watches as well as when returning to ATC frequency."
      },
      {
       "k": "V",
       "tag": "",
       "text": "In order to ensure that one pilot is in command of the controls at all times, a high level of workload management and discipline is vital. Distractions such as paperwork, P/A’s, reading or eating without handing over controls shall be avoided. Therefore, the other pilot is to be kept in the loop by making use of the two-way-communication rule. However, a pilot on controls (even in manual flight for short intervals), easily may handle RT as this relates directly to his tasks. For that reason, a non-ATC call (e.g. interphone) should be answered by PM."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Maintain situational awareness of your position and flight plan progress."
      },
      {
       "k": "V",
       "tag": "",
       "text": "When ATC assigns you a long-range “direct” clearance, create abeam fix waypoints: - approximately every 150-200 nm, OR - approximately every 30 minutes of flight, OR - to mark FIR boundary (for Air-Ground communication awareness)."
      },
      {
       "k": "V",
       "tag": "",
       "text": "As a general rule, you should always be able to provide a position report from a nearby fix."
      },
      {
       "k": "V",
       "tag": "",
       "text": "After one hour or more flight time, Commander will write cruise engine parameters to the ATLB only once per duty period. During this reading, A/T must be OFF for at least 1 minute in smooth conditions."
      },
      {
       "k": "V",
       "tag": "",
       "text": "If one of the pilot has to leave the cockpit during the flight; the FMA, ENG status, ATC frequencies, TIME must be announced, as well as on pilot return, with any other changes, if they were during pilot leave period."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Certain precautionary must be conducted to reduce any security risk. Cabin attendant should be called in to the cockpit. The cockpit door shall be closed and locked. When one cabin crew will be in the cockpit, remaining pilot shall wear his headset, increase speaker volume level and fasten his/her shoulder harness."
      },
      {
       "k": "C",
       "tag": "",
       "text": "The pilot in the cockpit will recycle the Fasten Belts sign on and off repeatedly if the other pilot is required in the cockpit immediately."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] Cockpit Scan (TOC, every 30 minutes, before TOD)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "92",
      "pdf": "160"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Cockpit Scan should be accomplished at TOC and thereafter once every 30 minutes approximately and before TOD:"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check fuel temperature"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check electrical system for normal operation of generators and TRUs."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check pressurization for correct cabin altitude and normal operation."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check air conditioning system for correct cabin temperature."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check all other systems/engine indications for normal operation."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check flight instruments and indicators"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check CDU for optimum cruise altitude and CRZ CG"
      }
     ]
    }
   ]
  },
  {
   "id": "desc",
   "title": "Descent Procedure",
   "section": "2.2.38",
   "pages": {
    "ch": "102–103",
    "pdf": "170–171"
   },
   "trigger": [
    "Start the Descent Procedure before the airplane descends below the cruise altitude for arrival at destination."
   ],
   "intro": [
    "The Descent preparation should typically start at approximately 60NM before the T/D point and should be completed before the airplane descends below the cruise altitude for the arrival.",
    "Complete the Descent Procedure by 10,000 feet MSL."
   ],
   "who": "PF / PM",
   "callouts": [],
   "rows": [
    {
     "who": "-",
     "panel": "[General] Descent",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "102",
      "pdf": "170"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "The normal Descent speed below FL 100 is 250 Kts."
      },
      {
       "k": "V",
       "tag": "",
       "text": "ATC requests to maintain speed higher that 250 Kts below FL100 can be accepted, but not lower that transition level or 5000 ft whichever is higher."
      },
      {
       "k": "N",
       "tag": "",
       "text": "While 1000 feet below/above selected ALT/FL vertical speed must be not more than 1000 ft/min. Recommended: While 2000 feet below/above selected ALT/FL vertical speed must be not more than 2000 ft/min."
      },
      {
       "k": "V",
       "tag": "",
       "text": "PM should announce “ONE THOUSAND TO LEVEL OFF” (approx. 1500’ to FL cleared by ATC)."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Descent preparation (approx. 60 NM before T/D)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "102",
      "pdf": "170"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "To initiate Descent Procedure call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "SET CDU, TUNE RADIO FOR ILS (RNAV, VOR/DME etc.) APPROACH RW XX and DESTINATION NAME"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Following the received setup information from PM, transfer control of the A/C to PM and complete Approach and Landing Briefing, and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "YOU HAVE CONTROL AND COMMUNICATION. I’LL BRIEF YOU"
      },
      {
       "k": "X",
       "tag": "",
       "text": "During the brief:"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Use INIT/REF CDU page to check landing ILS FREQ and RW course with appropriate chart FDP X"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Verify of completion all mean of setup for landing done by PM using EFB applications FDP X, and OPT Landing on Route."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set approach altimeters bugs minima and speed bugs for APP."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Verify or set VREF* on the Approach Reference Page."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Descent preparation (approx. 60 NM before T/D)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "102",
      "pdf": "170"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do the DESCENT procedure:"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Obtain destination and alternate WX and pass it to PF."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Modify CDU Pages: For type of approach (STAR, TRANSITION and APPROACH), Check Landing Weight and Distance set VREF SPEED*, altimeters bugs minima, for approach as directed by PF."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set and verify the navigation radios and course for the approach."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Complete FMS Descent Forecast Page."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set Autobrake position, as required."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that pressurization is set to landing altitude at destination."
      },
      {
       "k": "X",
       "tag": "",
       "text": "After procedure is complete call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "CDU SET, RADIO TUNE FOR ILS (RNAV, VOR/DME etc.) APPROACH RW XX"
      }
     ]
    },
    {
     "who": "B",
     "panel": "[PF/PM] Landing weight and performance",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "102",
      "pdf": "170"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Check that landing GROSS WT is less than MAX LANDING WT"
      },
      {
       "k": "N",
       "tag": "",
       "text": "Within 200 nm from destination, actual airplane gross weight (GROSS WT) should be used for Vref selection."
      },
      {
       "k": "N",
       "tag": "",
       "text": "BoeingOPT Landing Enroute and QRH Performance Inflight Advisory Information Normal Configuration landing distances already include 15% Stopping Margin."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check landing performance."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Perform calculation of landing distance using Boeing OPT Landing Enroute based on actual autobrake setting and runway condition."
      },
      {
       "k": "N",
       "tag": "",
       "text": "(CL) set STBY altimeter to destination QNH, (NG) preselect destination QNH is Captain responsibility."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Landing weight and performance",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "103",
      "pdf": "171"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "CL",
       "text": "*(CL) Set bugs at VREF, VREF+15 and flaps up maneuvering speed."
      },
      {
       "k": "X",
       "tag": "CL",
       "text": "(CL) Set the DH REF/radio altimeter minimums as needed for the approach."
      },
      {
       "k": "X",
       "tag": "NG",
       "text": "(NG) Set the RADIO/BARO minimums as needed for the approach."
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Строки «(CL) Set bugs …», «Set the DH REF …», «Set the RADIO/BARO minimums …» стоят под таблицей с левого края, без колонки; отнесены к PF по положению в колонке Pilot Flying."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Prior to TOD",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "103",
      "pdf": "171"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Inform the cabin crew about arrival time and weather at destination prior to TOD."
      }
     ]
    },
    {
     "who": "B",
     "panel": "[PF/PM] Prior to TOD",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "103",
      "pdf": "171"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Both pilots will wear shoulder harness and headset prior to starting descent."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Before the commencement of descent both pilots shall check that jumpseat occupant use seatbelts and take away all personal belongings."
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Prior to TOD",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "103",
      "pdf": "171"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "FASTEN BELTS SIGN",
       "val": "ON (Captain responsibility)"
      },
      {
       "k": "A",
       "tag": "",
       "item": "TCAS Above / Below switch (If installed)",
       "val": "BELOW"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set ANTI-ICE as required."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Cabin/Cockpit Temperature Control: as you start descent it will be necessary to select a slightly lower Cabin and Cockpit temperature for optimum passenger comfort."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Descent checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "103",
      "pdf": "171"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Review the system annunciator lights."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Check landing performance"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "DESCENT CHECKLIST"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Descent checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "103",
      "pdf": "171"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Recall and review the system annunciator lights"
      },
      {
       "k": "X",
       "tag": "",
       "text": "(YR321) Verify that the autoland advisory messages are not shown"
      },
      {
       "k": "Q",
       "tag": "",
       "text": "«(YR321)» — обозначение борта в документе; к какому из бортов UP-B… относится, из OM-B неясно. Показано для всех."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Do the DESCENT CHECKLIST."
      }
     ]
    }
   ]
  },
  {
   "id": "app",
   "title": "Approach Procedure",
   "section": "2.2.39",
   "pages": {
    "ch": "103–106",
    "pdf": "171–174"
   },
   "trigger": [
    "The Approach Procedure is normally started at transition level."
   ],
   "intro": [
    "Complete the Approach Procedure before: the initial approach fix, or the start of radar vectors to the final approach course, or the start of a visual approach"
   ],
   "who": "PF / PM",
   "callouts": [],
   "rows": [
    {
     "who": "-",
     "panel": "[General] Approach",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "103",
      "pdf": "171"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "PF shall guard the throttle from RA 2500 both manual and automatic flight."
      },
      {
       "k": "V",
       "tag": "T:3741",
       "text": "(UP-B3741) For an instrument approach using IAN, select the approach procedure on the ARRIVALS page. Select the G/S prompt OFF if flying an ILS approach where the G/S transmitter is inoperative or when the G/S data is unreliable. Do not manually build the approach to add waypoints to the selected FMC procedure."
      },
      {
       "k": "V",
       "tag": "",
       "text": "When using QFE, the use of LNAV/VNAV and IAN are not authorized."
      },
      {
       "k": "V",
       "tag": "",
       "text": "For a GLS approach, select the appropriate GLS channel."
      },
      {
       "k": "V",
       "tag": "",
       "text": "For an ILS, LOC, BCRS, SDF or LDA approach, select the appropriate localizer frequency."
      },
      {
       "k": "V",
       "tag": "",
       "text": "For a BCRS approach, enter the front course in the Mode Control Panel COURSE window. Do not select VOR/LOC."
      },
      {
       "k": "V",
       "tag": "",
       "text": "For all other approaches, select a VOR frequency in both VHF control panels."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] 10,000 feet MSL (FL100)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "FL100 PROCEDURE"
      },
      {
       "k": "K",
       "tag": "",
       "text": "TEN THOUSAND FEET PROCEDURE"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Weather radar TERR or WXR"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] 10,000 feet MSL (FL100)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At or above 10,000 feet MSL, set the INBOARD/FIXED LANDING to ON and TURNOFF light switches as required."
      },
      {
       "k": "X",
       "tag": "",
       "text": "LOGO light –ON ( at night)"
      },
      {
       "k": "X",
       "tag": "",
       "text": "CHIME ONLY (use as essential), or FASTEN SEAT BELT sign OFF then ON and leave in ON position."
      },
      {
       "k": "A",
       "tag": "",
       "item": "Weather radar",
       "val": "TERR"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] If AUTOLAND is expected",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "If AUTOLAND is expected call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "START APU"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] If AUTOLAND is expected",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Start APU and when APU is available call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "APU IS AVALIABLE"
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] Transition level",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At transition level (or when cleared to an altitude) set and crosscheck the altimeters. PM call: “TRANSITION LEVEL”"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Transition level",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "K",
       "tag": "",
       "text": "TRANSITION LEVEL"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Reset altimeter to QNH (QFE) and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "QNH (QFE) SET"
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Transition level",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "ALTIMETERS RESET QNH (QFE)___"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Reset altimeter to QNH (QFE), call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "QNH (QFE)__SET"
      },
      {
       "k": "N",
       "tag": "",
       "text": "From IAF PF has on CDU PROGRESS page 4 /4 as active page and PM has DESCENT page as active page. It is necessary to monitor lateral and longitudinal ANP, VNAV performance, etc."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Approach procedure and checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "APPROACH PROCEDURE"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "APPROACH CHECKLIST"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Approach procedure and checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Check course and frequency for active runway and selected type of approach."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Do “APPROACH CHECKLIST”"
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] Approach procedure and checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "",
       "text": "If ANP is acceptable (normally for aircraft equipped with GPS update) and additional update from VOR of destination airport within 25 NM is not required, combined callout “APPROACH SET UP, APPROACH CHECKIST” is acceptable."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] Less than 20 NM to landing RW (Approach set up)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104",
      "pdf": "172"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When total track distance to landing RW on PROGRESS page CDU <20 NM or aircraft on heading to intercept the final approach course (distance 3 NM or less) to RW extension."
      }
     ]
    },
    {
     "who": "PF",
     "panel": "[PF/PM] Less than 20 NM to landing RW (Approach set up)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104–105",
      "pdf": "172–173"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "APPROACH SET UP"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Use CMAPS abbreviation"
      },
      {
       "k": "X",
       "tag": "T:3721",
       "text": "(UP-B3721) HSI Switches set VOR/ILS"
      },
      {
       "k": "X",
       "tag": "",
       "text": "C – check that course (both) for the approach is set;"
      },
      {
       "k": "X",
       "tag": "",
       "text": "M – check that both VHF NAV is set MANUAL or check ACTIVE mode."
      },
      {
       "k": "X",
       "tag": "",
       "text": "A – Push APP or VOR/LOC mode on MCP as required and call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "APP"
      },
      {
       "k": "K",
       "tag": "",
       "text": "VOR/LOC"
      },
      {
       "k": "X",
       "tag": "",
       "text": "P – Engage second autopilot if needed"
      },
      {
       "k": "X",
       "tag": "",
       "text": "S – check STBY ADI in APP mode if applicable"
      }
     ]
    },
    {
     "who": "PM",
     "panel": "[PF/PM] Less than 20 NM to landing RW (Approach set up)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "104–105",
      "pdf": "172–173"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do “APPROACH SET UP”"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Use CMAPS abbreviation"
      },
      {
       "k": "X",
       "tag": "T:3721",
       "text": "(UP-B3721) HSI Switches set VOR/ILS"
      },
      {
       "k": "X",
       "tag": "",
       "text": "C – check that course (both) for the approach is set;"
      },
      {
       "k": "X",
       "tag": "",
       "text": "M – set both VHF NAV in MANUAL or check ACTIVE mode. ILS/VOR FREQ (PF side) is tuned and identified."
      },
      {
       "k": "X",
       "tag": "",
       "text": "Call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "ILS/VOR IDENTIFED"
      },
      {
       "k": "X",
       "tag": "",
       "text": "A – Check APP or VOR/LOC mode on MCP as required and call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "G/S and VOR/LOC ARMED"
      },
      {
       "k": "K",
       "tag": "",
       "text": "VOR/LOC ARMED"
      },
      {
       "k": "X",
       "tag": "",
       "text": "P – Check engagement of second autopilot"
      },
      {
       "k": "X",
       "tag": "",
       "text": "S – set STBY ADI in APP mode if applicable"
      }
     ]
    },
    {
     "who": "-",
     "panel": "[General] Flap Extension Schedule",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "105",
      "pdf": "173"
     },
     "tag": "",
     "lines": [
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Flap Extension Schedule. Current Flap Position Up: At Speed (knots) a*/b*/c* 210 - 220 - 230, Select Flaps 1, Command Speed for Selected Flaps 190 - 200 - 210"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Current Flap Position 1: At Speed 190-200-210, Select Flaps 5, Command Speed 180 - 190 - 200"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Current Flap Position 5: At Speed 180- 190-200, Select Flaps 10, Command Speed 170 - 180 - 190"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Current Flap Position 10: At Speed 170 - 180 - 190, Select Flaps 15, Command Speed 150 - 160 - 170"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Current Flap Position 15: At Speed 150 - 160 - 170, Select Flaps 25, Command Speed 140 - 150 - 160"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "(CL) Current Flap Position 25: At Speed 140 - 150 - 160, Select Flaps 30 or 40, Command Speed (VREF30 or VREF40) + wind additives"
      },
      {
       "k": "V",
       "tag": "CL",
       "text": "a* = At and below 53,070 kgs (117000lbs). b* = Above 53,070 kgs (117000 lbs) and up to 62,823 kgs (138501 lbs). c* = Above 62,823 kgs (138501 lbs)."
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Flap Extension Schedule. Current Flap Position Up: At Speed tape “UP”, Select Flaps 1, Command Speed “1”"
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Current Flap Position 1: At Speed tape “1”, Select Flaps 5, Command Speed “5”"
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Current Flap Position 5: At Speed tape “5”, Select Flaps 15, Command Speed “15”"
      },
      {
       "k": "V",
       "tag": "NG",
       "text": "(NG) Current Flap Position 15: At Speed tape “15”, Select Flaps 30 or 40, Command Speed (VREF30 or VREF40) + wind additives."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Procedure: “GEAR DOWN, FLAPS 15” configuration must be selected no later than 5 nm from runway threshold to achieve a stabilized approach landing configuration during instrument approach."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Recommendation: To assist in identification of “FLAPS 1”, “FLAPS 5” and “GEAR DOWN, FLAPS 15” configurations you may use the following technique: Select FIX page on CDU; Enter the RWXX waypoint as a fix (active runway threshold from LEG PAGE); Enter a 10 nm ring around from active runway threshold; Enter a 5 nm ring around from active runway threshold; Also, RW heading and RW back course may be entered to display the RW centerline extensions."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Some approaches may require establishing final approach configuration earlier to permit a stabilized approach."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] Before 10 nm ring (FLAPS 1 / FLAPS 5)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "105–106",
      "pdf": "173–174"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Before 10 nm ring which defines “FLAPS 1(5)” configuration point:"
      },
      {
       "k": "X",
       "tag": "",
       "text": "From IAF PF should select PROGRESS PAGE 4/4 to monitor ANP (CL) monitor RNP/ANP in ND (NG) to make decision continue use LNAV or change to HDG SEL;"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Select “FLAPS 1”, when decelerating through the flaps up maneuvering speed;"
      },
      {
       "k": "X",
       "tag": "",
       "text": "When appropriate, select the next flap position and then set the airspeed cursor to that flap maneuvering speed;"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Select “FLAPS 5” (usually approximately 3 nm before FAF);"
      },
      {
       "k": "X",
       "tag": "",
       "text": "From FAF PM use PROGRESS PAGE 2/4 to monitor Head (Tail) Wind Component to do VREF correction."
      }
     ]
    },
    {
     "who": "-",
     "panel": "[PF/PM] 8 nm / radio altitude 2500 feet (not later than 5 nm)",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "106",
      "pdf": "174"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "At distance from threshold 8 nm when radio altimeter is alive and radio altitude is 2500 feet but not later than 5 nm ring from threshold, call"
      },
      {
       "k": "K",
       "tag": "",
       "text": "GEAR DOWN, FLAPS 15"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Select “GEAR DOWN, FLAPS 15”;"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Select landing flaps configuration and approach speed."
      }
     ]
    }
   ]
  },
  {
   "id": "aland",
   "title": "After Landing Procedure",
   "section": "2.2.53",
   "pages": {
    "ch": "147",
    "pdf": "215"
   },
   "trigger": [
    "Start the After Landing Procedure when clear of the active runway and SPEEDBRAKE is retracted."
   ],
   "intro": [
    "The aircraft that is exiting or crossing a runway is considered to be “clear” when all parts of that aircraft are beyond the runway side stripe marking.",
    "If instructions have not been received from ATC, stop the aircraft after clearing the runway, contact ATC and obtain taxi clearance."
   ],
   "who": "C / F/O",
   "callouts": [],
   "rows": [
    {
     "who": "-",
     "panel": "Engine cooldown",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "Engine cooldown recommendations: Run the engines for at least 3 minutes. Use a thrust setting normally used for taxi operations. Routine cooldown times less than 3 minutes are not recommended."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Speedbrake",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "When Captain moves the SPEEDBRAKE lever is DOWN or call:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "SPEEDBRAKE lever",
       "val": "DOWN",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 330,
         "y": 130
        },
        "NG": {
         "img": "ngped",
         "x": 657,
         "y": 1782
        }
       }
      },
      {
       "k": "K",
       "tag": "",
       "text": "AFTER LANDING PROCEDURE"
      },
      {
       "k": "X",
       "tag": "",
       "text": "When Captain moves the SPEEDBRAKE lever is DOWN and active runway is vacated or call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "AFTER LANDING PROCEDURE"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Speedbrake",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do AFTER LANDING PROCEDURE"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that SPEEDBRAKE lever is DOWN and start AFTER LANDING PROCEDURE"
      }
     ],
     "loc": {
      "CL": {
       "img": "aft",
       "x": 330,
       "y": 130
      },
      "NG": {
       "img": "ngped",
       "x": 657,
       "y": 1782
      }
     }
    },
    {
     "who": "FO",
     "panel": "Probe heat",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "PITOT STATIC/PROBE HEAT switches",
       "val": "AUTO",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 880,
         "y": 1012,
         "check": "На Classic-макете у PITOT STATIC HEAT положения OFF/ON (AUTO нет), а OM-B пишет AUTO. ⚠ проверить"
        },
        "NG": {
         "img": "ngovh",
         "x": 855,
         "y": 535
        }
       }
      },
      {
       "k": "Q",
       "tag": "",
       "text": "В OM-B: «Set the PITOT STATIC/PROBE HEAT switches to AUTO». На Classic-макете у PITOT STATIC HEAT положения OFF/ON, AUTO нет. Перенесено дословно. ⚠ проверить"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Landing lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "RETRACTABLE LANDING light switches or OUTBOARD LANDING light switches (if required) (as installed)",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 190,
         "y": 2075
        },
        "NG": {
         "img": "ngovh",
         "x": 530,
         "y": 1000
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "LANDING light switches or INBOARD LANDING light switches or FIXED LANDING light switches (as installed)",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 297,
         "y": 2075
        },
        "NG": {
         "img": "ngovh",
         "x": 592,
         "y": 1000,
         "check": "На NG-макете метка у FIXED landing lights."
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Taxi light",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "TAXI light switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 488,
         "y": 2075
        },
        "NG": {
         "img": "ngovh",
         "x": 677,
         "y": 1002
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Flight/Ground switch",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flight/Ground switch",
       "val": "GRD (as installed)",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1845
        }
       }
      }
     ]
    },
    {
     "who": "B",
     "panel": "Exterior lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Crew sets the exterior lights as needed."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Engine start switches",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ENGINE START switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 635,
         "y": 2080
        },
        "NG": {
         "img": "ngovh",
         "x": 780,
         "y": 985
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "If the Engine Anti–Ice system is operating - leave ENGINE START switches ON until engines shutdown and Engine Anti–Ice system is OFF."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Strobe light",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "STROBE light switch",
       "val": "OFF/STEADY",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1050,
         "y": 2075
        },
        "NG": {
         "img": "ngovh",
         "x": 928,
         "y": 1002
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Autobrake",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "AUTOBRAKE selector",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1182,
         "y": 525
        },
        "NG": {
         "img": "ngip",
         "x": 805,
         "y": 1320
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Flap lever",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flap Lever",
       "val": "UP (“15” if ice/slush accumulation possibility exists)",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 765,
         "y": 270
        },
        "NG": {
         "img": "ngped",
         "x": 857,
         "y": 1875
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Stabilizer trim",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Stabilizer Trim",
       "val": "5 units (for -800 shall be set 4 units)",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 380,
         "y": 420,
         "check": "Метка на колесе STAB TRIM / шкале у РУД. ⚠ проверить"
        },
        "NG": {
         "img": "ngped",
         "x": 685,
         "y": 1935,
         "check": "Метка на шкале STAB TRIM у рукоятки триммера. ⚠ проверить"
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Weather radar",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Weather radars (WXR/TERR)",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 1000,
         "y": 665
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2212
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Transponder",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Transponder",
       "val": "Set as needed",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Maintain assigned code till arrival to the parking stand and select an active transponder setting (XPNDR or ALT ON as installed), but not a TCAS mode."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "APU",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "APU",
       "val": "Start (consider best time for start)",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 530,
         "y": 2095
        },
        "NG": {
         "img": "ngovh",
         "x": 696,
         "y": 1015
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "ISFD",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) ISFD APP button",
       "val": "PUSH",
       "loc": {
        "NG": {
         "img": "ngip",
         "x": 668,
         "y": 1340
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Standby horizon",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) Standby Horizon approach mode selector",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 735,
         "y": 410,
         "check": "Метка на standby horizon (резервный авиагоризонт); переключатель approach mode на макете не подписан. ⚠ проверить"
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Verify",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "147",
      "pdf": "215"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Verify After Landing procedural steps are completed"
      }
     ]
    }
   ]
  },
  {
   "id": "park",
   "title": "Parking Procedure",
   "section": "2.2.54",
   "pages": {
    "ch": "148",
    "pdf": "216"
   },
   "trigger": [
    "After the After Landing Procedure, during taxi in to the parking stand."
   ],
   "intro": [],
   "who": "C / F/O",
   "callouts": [],
   "rows": [
    {
     "who": "-",
     "panel": "Stand entry",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "148",
      "pdf": "216"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "Do not enter the stand if automatic stand entry guidance system is switched off or does not display correct information or ground marshaller is not present."
      }
     ]
    },
    {
     "who": "B",
     "panel": "Taxi in",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "148",
      "pdf": "216"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "During taxi in, LP monitors area in the front and left of the aircraft and RP keeps constant watch of the right side looking for the traffic and obstacles."
      }
     ]
    },
    {
     "who": "CFO",
     "panel": "If the aircraft must be towed (pushed back) to its parking stand",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "148",
      "pdf": "216"
     },
     "tag": "",
     "lines": [
      {
       "k": "N",
       "tag": "",
       "text": "If the aircraft must be towed (pushed back) to its parking stand, use the following procedure:"
      },
      {
       "k": "X",
       "tag": "",
       "text": "If expecting towing or pushback make announcement (C or FO) “CABIN CREW EXPECT PUSHBACK” by PA;"
      },
      {
       "k": "K",
       "tag": "",
       "text": "CABIN CREW EXPECT PUSHBACK"
      }
     ]
    },
    {
     "who": "CFO",
     "panel": "APU on busses",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "148",
      "pdf": "216"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Ensure that the APU is started and on busses;"
      }
     ],
     "loc": {
      "CL": {
       "img": "ovh",
       "x": 465,
       "y": 1815
      },
      "NG": {
       "img": "ngovh",
       "x": 646,
       "y": 887
      }
     }
    },
    {
     "who": "CFO",
     "panel": "Parking brake",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "148",
      "pdf": "216"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Stop the aircraft and set the parking brake;"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Parking brake",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 385,
         "y": 610
        },
        "NG": {
         "img": "ngped",
         "x": 683,
         "y": 2042
        }
       }
      }
     ]
    },
    {
     "who": "CFO",
     "panel": "Engines",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "148",
      "pdf": "216"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Both engines",
       "val": "Shut down",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 520
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2056
        }
       }
      }
     ]
    },
    {
     "who": "CFO",
     "panel": "Hydraulic panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "148",
      "pdf": "216"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Both hydraulic system A pumps",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Ensure that system A hydraulic pressure drops to zero;"
      }
     ]
    },
    {
     "who": "CFO",
     "panel": "Ground crew",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "148",
      "pdf": "216"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Establish communications with ground crew;"
      }
     ]
    }
   ]
  },
  {
   "id": "shut",
   "title": "Shutdown Procedure",
   "section": "2.2.55",
   "pages": {
    "ch": "148–151",
    "pdf": "216–219"
   },
   "trigger": [
    "Start the Shutdown Procedure after taxi is completed."
   ],
   "intro": [],
   "who": "C / F/O",
   "callouts": [],
   "rows": [
    {
     "who": "CFO",
     "panel": "Parking brake",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "148",
      "pdf": "216"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Parking brake",
       "val": "Set",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 385,
         "y": 610
        },
        "NG": {
         "img": "ngped",
         "x": 683,
         "y": 2042
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the parking brake warning light is illuminated"
      },
      {
       "k": "N",
       "tag": "",
       "text": "If parked on a sloped or slippery ramp or high winds are likely (thunderstorm or frontal passage, etc.), consideration should be given to leaving brakes set. “A” system pressure should be zero prior to releasing brakes to keep hydraulic fluid from transferring between systems."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Electrical power",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "148",
      "pdf": "216"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Electrical power – Set"
      },
      {
       "k": "X",
       "tag": "",
       "text": "If APU power is needed:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the APU GENERATOR OFF BUS light is illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "APU GENERATOR bus switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 465,
         "y": 1815
        },
        "NG": {
         "img": "ngovh",
         "x": 646,
         "y": 887
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the BUS OFF/SOURSE OFF lights are extinguished."
      },
      {
       "k": "X",
       "tag": "",
       "text": "If external power is needed:"
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the GRD POWER AVAILABLE light is illuminated."
      },
      {
       "k": "A",
       "tag": "",
       "item": "GRD POWER switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 460,
         "y": 1635
        },
        "NG": {
         "img": "ngovh",
         "x": 666,
         "y": 807
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the BUS OFF/SOURSE lights are extinguished."
      }
     ]
    },
    {
     "who": "C",
     "panel": "Engine start levers",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "149",
      "pdf": "217"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Engine start levers",
       "val": "CUTOFF",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 545,
         "y": 520
        },
        "NG": {
         "img": "ngped",
         "x": 760,
         "y": 2056
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "Operate the engines at or near idle thrust for a minimum of three minutes before shutdown to thermally stabilize the engines and reduce undercowl soak-back temperatures. Taxi thrust can be considered idle thrust for this purpose."
      },
      {
       "k": "N",
       "tag": "",
       "text": "If idle reverse thrust or no reverse thrust is used during the landing rollout, the three minute period can begin when thrust is reduced to idle for landing."
      },
      {
       "k": "N",
       "tag": "",
       "text": "Routine cooldown times of less than three minutes before engine shutdown can cause engine degradation."
      }
     ]
    },
    {
     "who": "C",
     "panel": "If towing is needed",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "149",
      "pdf": "217"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "If towing is needed:"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Establish communications with ground handling personnel"
      },
      {
       "k": "W",
       "tag": "",
       "text": "If the nose gear steering lockout pin is not installed and hydraulic system A is pressurized, any change to electrical or hydraulic power with the tow bar connected may cause unwanted tow bar movement."
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the nose gear steering lockout pin is installed, or, if the nose gear steering lockout pin is not used."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "If towing is needed",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "149",
      "pdf": "217"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "System A HYDRAULIC PUMP switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 912,
         "y": 1440
        },
        "NG": {
         "img": "ngovh",
         "x": 857,
         "y": 715
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the system A pump LOW PRESSURE lights are illuminated."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Do not hold or turn the nose wheel steering wheel during pushback or towing. This can damage the nose gear or the tow bar."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Do not use airplane brakes to stop the airplane during pushback or towing. This can damage the nose gear or the tow bar."
      }
     ]
    },
    {
     "who": "C",
     "panel": "If towing is needed",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "149",
      "pdf": "217"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Set or release the parking brake as directed by ground handling personnel."
      }
     ]
    },
    {
     "who": "-",
     "panel": "Parking position",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "149",
      "pdf": "217"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "WHEN A/C IS ON THE PARKING POSITION and parking brake is set, call “CABIN CREW, PARKING POSITION” for initiation Cabin Crew disarm doors procedure."
      },
      {
       "k": "K",
       "tag": "",
       "text": "CABIN CREW, PARKING POSITION"
      },
      {
       "k": "Q",
       "tag": "",
       "text": "Кто говорит «CABIN CREW, PARKING POSITION», в OM-B не указано (строка без колонки). ⚠ проверить"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Passenger signs",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "149",
      "pdf": "217"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "FASTEN BELTS switch",
       "val": "AS NEEDED",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 717,
         "y": 1650
        },
        "NG": {
         "img": "ngovh",
         "x": 782,
         "y": 818
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "When AIRSTAIR built into aircraft and TTMAC < 41%:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "FASTEN BELTS switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 717,
         "y": 1650
        },
        "NG": {
         "img": "ngovh",
         "x": 782,
         "y": 818
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Standard procedures for passenger disembarkation are used."
      },
      {
       "k": "X",
       "tag": "",
       "text": "If TTMAC ≥ 41%:"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Leave FASTEN BELTS Switch – ON"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Turn FASTEN BELTS Switch – OFF after START of unloading of the AFT cargo compartment"
      },
      {
       "k": "X",
       "tag": "",
       "text": "SPECIAL PROCEDURES FOR PASSENGER DISEMBARKATION shall be followed."
      },
      {
       "k": "X",
       "tag": "",
       "text": "If TTMAC ≥ 46%:"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Leave FASTEN BELTS Switch – ON"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Turn FASTEN BELTS Switch – OFF after report of disembarkation of eight rear rows."
      },
      {
       "k": "X",
       "tag": "",
       "text": "SPECIAL PROCEDURES FOR PASSENGER DISEMBARKATION shall be followed"
      },
      {
       "k": "N",
       "tag": "",
       "text": "For details of SPECIAL PROCEDURES FOR PASSENGER DISEMBARKATION when either single or dual passenger stairs refer to OM-B chapter 7 “LOADING”."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Anti collision light",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "149",
      "pdf": "217"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ANTI COLLISION light switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1125,
         "y": 2075
        },
        "NG": {
         "img": "ngovh",
         "x": 960,
         "y": 1002
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "At 10% N1 or below place the ANTI COLLISION light switch OFF."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Fuel panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "FUEL PUMP switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 165,
         "y": 1760
        },
        "NG": {
         "img": "ngovh",
         "x": 530,
         "y": 900
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "Whenever the APU is operating, keep fuel under boost Left Fuel Pump pressure to the APU in order to extend the service life of the APU fuel control unit (AC power required)."
      },
      {
       "k": "C",
       "tag": "",
       "text": "Do not use the center tank fuel pumps with the flight deck unattended."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Galley power",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) GALLEY power switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 485,
         "y": 1170
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "IFE/PASS SEAT power",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) IFE/PASS SEAT power switch",
       "val": "As needed",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 712,
         "y": 627
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Anti-ice",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "WING ANTI-ICE switch",
       "val": "VERIFY OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 850,
         "y": 1242
        },
        "NG": {
         "img": "ngovh",
         "x": 840,
         "y": 635
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "ENGINE ANTI-ICE switches",
       "val": "VERIFY OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 976,
         "y": 1252
        },
        "NG": {
         "img": "ngovh",
         "x": 892,
         "y": 635
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Hydraulic panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Hydraulic panel – Set"
      },
      {
       "k": "A",
       "tag": "",
       "item": "ENGINE HYDRAULIC PUMPS switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 820,
         "y": 1430,
         "check": "Метка на ENG 1 (A); ENG 2 (B) — крайний правый в ряду."
        },
        "NG": {
         "img": "ngovh",
         "x": 825,
         "y": 715,
         "check": "Метка на ENG 1 (A); ENG 2 (B) — крайний правый в ряду."
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "ELECTRIC HYDRAULIC PUMPS switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 910,
         "y": 1430
        },
        "NG": {
         "img": "ngovh",
         "x": 866,
         "y": 715
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Recirculation fan",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "RECIRCULATION FAN switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1290,
         "y": 1345
        },
        "NG": {
         "img": "ngovh",
         "x": 961,
         "y": 655
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Air conditioning",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "(CL) Air conditioning PACK switches – Set"
      },
      {
       "k": "A",
       "tag": "",
       "item": "One air conditioning PACK switch",
       "val": "AUTO or as needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1115,
         "y": 1480
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "Other air conditioning PACK switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1300,
         "y": 1480
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Air conditioning",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) Air conditioning PACK switches",
       "val": "AUTO",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 958,
         "y": 717
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Isolation valve",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) ISOLATION VALVE switch",
       "val": "AUTO",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1210,
         "y": 1500
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Isolation valve",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) ISOLATION VALVE switch",
       "val": "OPEN",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 1000,
         "y": 757
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Bleed air",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Engine BLEED air switches",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1110,
         "y": 1640,
         "check": "Метка на ENG 1 BLEED; ENG 2 BLEED — справа в том же ряду."
        },
        "NG": {
         "img": "ngovh",
         "x": 958,
         "y": 780,
         "check": "Метка на ENG 1 BLEED; ENG 2 BLEED — справа в том же ряду."
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "APU BLEED air switch",
       "val": "ON",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1190,
         "y": 1635
        },
        "NG": {
         "img": "ngovh",
         "x": 991,
         "y": 780
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Exterior lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Exterior lights switches",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1100,
         "y": 2075
        },
        "NG": {
         "img": "ngovh",
         "x": 930,
         "y": 1002
        }
       }
      }
     ]
    },
    {
     "who": "B",
     "panel": "Flight director",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "FLIGHT DIRECTOR switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 750,
         "y": 95,
         "check": "Метка на F/D switch стороны Captain на MCP; второй F/D — справа на MCP."
        },
        "NG": {
         "img": "ngip",
         "x": 780,
         "y": 1175,
         "check": "Метка на MCP; F/D switches — по краям MCP. ⚠ проверить"
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Transponder",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "TRANSPONDER",
       "val": "2000, then STBY",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 550,
         "y": 1250
        },
        "NG": {
         "img": "ngped",
         "x": 765,
         "y": 2310
        }
       }
      }
     ]
    },
    {
     "who": "C",
     "panel": "Parking brake",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "After the wheel chocks are in place:"
      },
      {
       "k": "A",
       "tag": "",
       "item": "Parking brake",
       "val": "Release",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 385,
         "y": 610
        },
        "NG": {
         "img": "ngped",
         "x": 683,
         "y": 2042
        }
       }
      },
      {
       "k": "N",
       "tag": "",
       "text": "Do not release parking brake if there is any doubt that aircraft will not held stationary (stand is slippery, the “chocks on” signal is missing or etc.). However bear in mind that the gear fuse melt is possible after intense braking."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "APU",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "APU switch",
       "val": "As needed",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 530,
         "y": 2095
        },
        "NG": {
         "img": "ngovh",
         "x": 696,
         "y": 1015
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "If not equipped with “delay off” feature, allow APU one minute cool down without electrical and pneumatic load before APU shut down."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Flight deck door",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "150",
      "pdf": "218"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flight deck door (as installed)",
       "val": "Unlock",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 830,
         "y": 1765
        },
        "NG": {
         "img": "ngped",
         "x": 930,
         "y": 2510
        }
       }
      },
      {
       "k": "V",
       "tag": "",
       "text": "Verify that the CABIN DOOR UNLOCKED light is illuminated."
      },
      {
       "k": "N",
       "tag": "",
       "text": "To avoid the possibility of the shoulder harness buckles snapping back and inadvertently pulling circuit breakers, hold both straps before releasing and than allow the straps to retract slowly to the stowed position."
      }
     ]
    },
    {
     "who": "C",
     "panel": "SHUTDOWN checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "SHUTDOWN CHECKLIST"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "SHUTDOWN checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do the SHUTDOWN checklist"
      }
     ]
    },
    {
     "who": "C",
     "panel": "Technical Logbook",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Technical Logbook",
       "val": "Fill out"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Flight documentation",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Flight documentation",
       "val": "Fill out"
      },
      {
       "k": "X",
       "tag": "",
       "text": "Complete fill out of journey log and collect all flight documentation into the flight envelope."
      }
     ]
    }
   ]
  },
  {
   "id": "secure",
   "title": "Secure Procedure",
   "section": "2.2.56",
   "pages": {
    "ch": "151",
    "pdf": "219"
   },
   "trigger": [
    "After SCCM has reported “CABIN IS CLEAR” Start the Secure Procedure at the end of journey."
   ],
   "intro": [],
   "who": "C / F/O",
   "callouts": [],
   "rows": [
    {
     "who": "FO",
     "panel": "IRS",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "IRS mode selectors",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 462,
         "y": 585
        },
        "NG": {
         "img": "ngovh",
         "x": 663,
         "y": 290
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "CAB/UTIL power",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) CAB/UTIL power switch",
       "val": "OFF",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 678,
         "y": 627
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "IFE/PASS SEAT power",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "NG",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(NG) IFE/PASS SEAT power switch",
       "val": "OFF",
       "loc": {
        "NG": {
         "img": "ngovh",
         "x": 712,
         "y": 627
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Galley power",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) GALLEY power switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 485,
         "y": 1170
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Emergency exit lights",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "EMERGENCY EXIT LIGHTS switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 697,
         "y": 1535
        },
        "NG": {
         "img": "ngovh",
         "x": 767,
         "y": 770
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Window heat",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "WINDOW HEAT switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 900,
         "y": 942
        },
        "NG": {
         "img": "ngovh",
         "x": 865,
         "y": 492
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Air conditioning",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "Air conditioning PACK switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1115,
         "y": 1480,
         "check": "Метка на L PACK; R PACK — справа в том же ряду."
        },
        "NG": {
         "img": "ngovh",
         "x": 958,
         "y": 717,
         "check": "Метка на L PACK; R PACK — справа в том же ряду."
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "APU BLEED air switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 1190,
         "y": 1635
        },
        "NG": {
         "img": "ngovh",
         "x": 991,
         "y": 780
        }
       }
      }
     ]
    },
    {
     "who": "B",
     "panel": "Airspeed bugs",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) AIRSPEED MARKERS (BUGS)",
       "val": "“Bunch”",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 188,
         "y": 377
        }
       }
      }
     ]
    },
    {
     "who": "B",
     "panel": "Altimeter",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "CL",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "(CL) ALTIMETER REFERENCE MARKERS",
       "val": "zeroed",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 545,
         "y": 370
        }
       }
      }
     ]
    },
    {
     "who": "B",
     "panel": "Clock",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "CLOCK",
       "val": "Reset",
       "loc": {
        "CL": {
         "img": "ip",
         "x": 85,
         "y": 500
        },
        "NG": {
         "img": "ngip",
         "x": 165,
         "y": 1420
        }
       }
      }
     ]
    },
    {
     "who": "B",
     "panel": "Flight deck lighting",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "FLIGHT DECK LIGHTING",
       "val": "OFF/DIM"
      }
     ]
    },
    {
     "who": "B",
     "panel": "EFIS, display unit, FMC",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "EFIS, DISPLAY UNIT, FMC",
       "val": "DIM"
      }
     ]
    },
    {
     "who": "B",
     "panel": "Audio control panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "ACPs Transmitter Selector",
       "val": "FLT/INT",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 165,
         "y": 1440
        },
        "NG": {
         "img": "ngped",
         "x": 630,
         "y": 2270
        }
       }
      },
      {
       "k": "A",
       "tag": "",
       "item": "ACPs Receiver Switches",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "aft",
         "x": 165,
         "y": 1440
        },
        "NG": {
         "img": "ngped",
         "x": 630,
         "y": 2270
        }
       }
      },
      {
       "k": "X",
       "tag": "",
       "text": "Set all Audio Control Panels receiver switches to minimum volume and OFF."
      }
     ]
    },
    {
     "who": "C",
     "panel": "SECURE checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Call:"
      },
      {
       "k": "K",
       "tag": "",
       "text": "SECURE CHECKLIST"
      }
     ]
    },
    {
     "who": "FO",
     "panel": "SECURE checklist",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "Do the SECURE checklist"
      }
     ]
    }
   ]
  },
  {
   "id": "epd",
   "title": "Electrical Power Down",
   "section": "2.2.57",
   "pages": {
    "ch": "151",
    "pdf": "219"
   },
   "trigger": [
    "This procedure assumes Secure Procedure is complete"
   ],
   "intro": [],
   "who": "F/O",
   "callouts": [],
   "rows": [
    {
     "who": "FO",
     "panel": "APU / ground power",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "X",
       "tag": "",
       "text": "If APU was operating:"
      },
      {
       "k": "X",
       "tag": "",
       "text": "If not equipped with “delay off” feature, allow APU one minute cool down without electrical and pneumatic load before APU shut down."
      },
      {
       "k": "A",
       "tag": "",
       "item": "APU switch and/or GRD POWER switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 530,
         "y": 2095
        },
        "NG": {
         "img": "ngovh",
         "x": 696,
         "y": 1015
        }
       }
      },
      {
       "k": "N",
       "tag": "CL",
       "text": "(CL) Delay approximately 20 seconds after APU shutdown for the APU door to close to assure APU will start on the next flight."
      },
      {
       "k": "N",
       "tag": "NG",
       "text": "(NG) Delay approximately 2 minutes after the APU GEN OFF BUS light extinguishes."
      }
     ]
    },
    {
     "who": "FO",
     "panel": "Electrical panel",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "BATERY switch",
       "val": "OFF",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 395,
         "y": 1157
        },
        "NG": {
         "img": "ngovh",
         "x": 632,
         "y": 625
        }
       }
      }
     ]
    },
    {
     "who": "FO",
     "panel": "DC meter selector",
     "mock": null,
     "mockNG": null,
     "page": {
      "ch": "151",
      "pdf": "219"
     },
     "tag": "",
     "lines": [
      {
       "k": "A",
       "tag": "",
       "item": "DC Meter Selector",
       "val": "out of BAT position",
       "loc": {
        "CL": {
         "img": "ovh",
         "x": 390,
         "y": 1100,
         "check": "DC meter selector — поворотный селектор над BAT switch на electrical panel."
        },
        "NG": {
         "img": "ngovh",
         "x": 632,
         "y": 592,
         "check": "DC meter selector — поворотный селектор под DC/AC дисплеем на electrical panel."
        }
       }
      }
     ]
    }
   ]
  }
 ],
 "checklists": {
  "pfo": {
   "phase": "pfo",
   "name": "PREFLIGHT",
   "CL": {
    "src": "Appendix 1 Normal Checklist B737-300/500 (Classic)",
    "pdf": "417",
    "page": "Page 1",
    "items": [
     {
      "item": "OXYGEN",
      "val": "TESTED, 100%",
      "who": "L R"
     },
     {
      "item": "INSTR. TRANSFER SWITCHES",
      "val": "NORMAL",
      "who": "R"
     },
     {
      "item": "WINDOW HEAT",
      "val": "ON",
      "who": "R"
     },
     {
      "item": "PRESSURIZATION MODE SEL",
      "val": "AUTO",
      "who": "R"
     },
     {
      "item": "FLT INSTR",
      "val": "HEADING__, ALT__",
      "who": "L R"
     },
     {
      "item": "PARKING BRAKE",
      "val": "SET",
      "who": "L"
     },
     {
      "item": "ENGINE START LEVERS",
      "val": "CUTOFF",
      "who": "L"
     },
     {
      "item": "PITOT COVERS",
      "val": "REMOWED ON BOARD",
      "who": "L"
     },
     {
      "item": "GEAR PINS",
      "val": "3 CHECKED",
      "who": "L"
     }
    ]
   },
   "NG": {
    "src": "Appendix 3 Normal Checklist B737-700/800 (NG)",
    "pdf": "422",
    "page": "Page 6",
    "items": [
     {
      "item": "OXYGEN",
      "val": "TESTED, 100%",
      "who": "L R"
     },
     {
      "item": "NAVIGATION TRANSFER & DISPLAY SWITCHES",
      "val": "NORMAL, AUTO",
      "who": "R"
     },
     {
      "item": "WINDOW HEAT",
      "val": "ON",
      "who": "R"
     },
     {
      "item": "PRES-TION MODE SELECTOR",
      "val": "AUTO",
      "who": "R"
     },
     {
      "item": "FLT INSTR",
      "val": "HEADING_, ALTIMETER_",
      "who": "L R"
     },
     {
      "item": "PARKING BRAKE",
      "val": "SET",
      "who": "L"
     },
     {
      "item": "FUEL SPAR VALVES",
      "val": "CHECKED",
      "who": "L"
     },
     {
      "item": "ENGINE START LEVERS",
      "val": "CUTOFF",
      "who": "L"
     },
     {
      "item": "PITOT COVERS",
      "val": "REMOWED ON BOARD",
      "who": "L"
     },
     {
      "item": "GEAR PINS",
      "val": "3 CHECKED",
      "who": "L"
     }
    ]
   }
  },
  "pcap": {
   "phase": "pcap",
   "name": "PREFLIGHT",
   "CL": {
    "src": "Appendix 1 Normal Checklist B737-300/500 (Classic)",
    "pdf": "417",
    "page": "Page 1",
    "items": [
     {
      "item": "OXYGEN",
      "val": "TESTED, 100%",
      "who": "L R"
     },
     {
      "item": "INSTR. TRANSFER SWITCHES",
      "val": "NORMAL",
      "who": "R"
     },
     {
      "item": "WINDOW HEAT",
      "val": "ON",
      "who": "R"
     },
     {
      "item": "PRESSURIZATION MODE SEL",
      "val": "AUTO",
      "who": "R"
     },
     {
      "item": "FLT INSTR",
      "val": "HEADING__, ALT__",
      "who": "L R"
     },
     {
      "item": "PARKING BRAKE",
      "val": "SET",
      "who": "L"
     },
     {
      "item": "ENGINE START LEVERS",
      "val": "CUTOFF",
      "who": "L"
     },
     {
      "item": "PITOT COVERS",
      "val": "REMOWED ON BOARD",
      "who": "L"
     },
     {
      "item": "GEAR PINS",
      "val": "3 CHECKED",
      "who": "L"
     }
    ]
   },
   "NG": {
    "src": "Appendix 3 Normal Checklist B737-700/800 (NG)",
    "pdf": "422",
    "page": "Page 6",
    "items": [
     {
      "item": "OXYGEN",
      "val": "TESTED, 100%",
      "who": "L R"
     },
     {
      "item": "NAVIGATION TRANSFER & DISPLAY SWITCHES",
      "val": "NORMAL, AUTO",
      "who": "R"
     },
     {
      "item": "WINDOW HEAT",
      "val": "ON",
      "who": "R"
     },
     {
      "item": "PRES-TION MODE SELECTOR",
      "val": "AUTO",
      "who": "R"
     },
     {
      "item": "FLT INSTR",
      "val": "HEADING_, ALTIMETER_",
      "who": "L R"
     },
     {
      "item": "PARKING BRAKE",
      "val": "SET",
      "who": "L"
     },
     {
      "item": "FUEL SPAR VALVES",
      "val": "CHECKED",
      "who": "L"
     },
     {
      "item": "ENGINE START LEVERS",
      "val": "CUTOFF",
      "who": "L"
     },
     {
      "item": "PITOT COVERS",
      "val": "REMOWED ON BOARD",
      "who": "L"
     },
     {
      "item": "GEAR PINS",
      "val": "3 CHECKED",
      "who": "L"
     }
    ]
   }
  },
  "bstart": {
   "phase": "bstart",
   "name": "BEFORE START",
   "CL": {
    "src": "Appendix 1 Normal Checklist B737-300/500 (Classic)",
    "pdf": "417",
    "page": "Page 1",
    "items": [
     {
      "item": "DOORS",
      "val": "CLOSED",
      "who": "R"
     },
     {
      "item": "FLT DECK DOOR",
      "val": "CLOSED & LOCKED",
      "who": "R"
     },
     {
      "item": "FUEL",
      "val": "__KGS, PUMP(S) ON",
      "who": "L R"
     },
     {
      "item": "PASSENGER SIGNS",
      "val": "ON",
      "who": "R"
     },
     {
      "item": "WINDOWS",
      "val": "LOCKED",
      "who": "L R"
     },
     {
      "item": "MCP",
      "val": "V2__, HEADING__, ALTITUDE__",
      "who": "L"
     },
     {
      "item": "TAKEOFF SPEEDS",
      "val": "V1__, VR__, V2__",
      "who": "L R"
     },
     {
      "item": "CDU PREFLIGHT",
      "val": "COMPLETED",
      "who": "L R"
     },
     {
      "item": "RUDDER&AILERON TRIM",
      "val": "FREE&ZERO",
      "who": "L"
     },
     {
      "item": "TAXI AND T/O BRIEFING",
      "val": "COMPLETED",
      "who": "PF"
     },
     {
      "item": "ANTI COLLISION LIGHT",
      "val": "ON",
      "who": "R"
     }
    ]
   },
   "NG": {
    "src": "Appendix 3 Normal Checklist B737-700/800 (NG)",
    "pdf": "422",
    "page": "Page 6",
    "items": [
     {
      "item": "DOORS",
      "val": "CLOSED",
      "who": "R"
     },
     {
      "item": "FLT DECK DOOR",
      "val": "CLOSED & LOCKED",
      "who": "R"
     },
     {
      "item": "FUEL",
      "val": "__KGS, PUMP(S) ON",
      "who": "L R"
     },
     {
      "item": "PASSENGER SIGNS",
      "val": "ON",
      "who": "R"
     },
     {
      "item": "WINDOWS",
      "val": "LOCKED",
      "who": "L R"
     },
     {
      "item": "MCP",
      "val": "V2__, HEADING__, ALTITUDE__",
      "who": "L"
     },
     {
      "item": "TAKEOFF SPEEDS",
      "val": "V1__, VR__, V2__",
      "who": "L R"
     },
     {
      "item": "CDU PREFLIGHT",
      "val": "COMPLETED",
      "who": "L R"
     },
     {
      "item": "RUDDER&AILERON TRIM",
      "val": "FREE&ZERO",
      "who": "L"
     },
     {
      "item": "TAXI AND T/O BRIEFING",
      "val": "COMPLETED",
      "who": "PF"
     },
     {
      "item": "ANTI COLLISION LIGHT",
      "val": "ON",
      "who": "R"
     }
    ]
   }
  },
  "btaxi": {
   "phase": "btaxi",
   "name": "BEFORE TAXI",
   "CL": {
    "src": "Appendix 1 Normal Checklist B737-300/500 (Classic)",
    "pdf": "417",
    "page": "Page 1",
    "items": [
     {
      "item": "GENERATORS",
      "val": "ON",
      "who": "R"
     },
     {
      "item": "PITOT STATIC HEAT",
      "val": "ON",
      "who": "R"
     },
     {
      "item": "ANTI-ICE",
      "val": "ON/OFF",
      "who": "R"
     },
     {
      "item": "PACKS",
      "val": "AUTO",
      "who": "R"
     },
     {
      "item": "ISOLATION VALVE",
      "val": "AUTO",
      "who": "R"
     },
     {
      "item": "ENGINE START SWITCHES",
      "val": "CONT",
      "who": "R"
     },
     {
      "item": "RECALL",
      "val": "CHECKED",
      "who": "L R"
     },
     {
      "item": "AUTOBRAKE",
      "val": "RTO",
      "who": "R"
     },
     {
      "item": "ENGINE START LEVERS",
      "val": "IDLE DETEND",
      "who": "L"
     },
     {
      "item": "FLIGHT CONTROLS",
      "val": "CHECKED",
      "who": "L"
     },
     {
      "item": "GROUND PERSONNEL AND EQUIPMENT",
      "val": "CLEAR",
      "who": "L R"
     }
    ]
   },
   "NG": {
    "src": "Appendix 3 Normal Checklist B737-700/800 (NG)",
    "pdf": "422",
    "page": "Page 6",
    "items": [
     {
      "item": "GENERATORS",
      "val": "ON",
      "who": "R"
     },
     {
      "item": "PROBE HEAT",
      "val": "ON",
      "who": "R"
     },
     {
      "item": "ANTI-ICE",
      "val": "ON/OFF",
      "who": "R"
     },
     {
      "item": "PACKS",
      "val": "AUTO",
      "who": "R"
     },
     {
      "item": "ISOLATION VALVE",
      "val": "AUTO",
      "who": "R"
     },
     {
      "item": "ENGINE START SWITCHES",
      "val": "CONT",
      "who": "R"
     },
     {
      "item": "RECALL",
      "val": "CHECKED",
      "who": "L R"
     },
     {
      "item": "AUTOBRAKE",
      "val": "RTO",
      "who": "R"
     },
     {
      "item": "ENGINE START LEVERS",
      "val": "IDLE DETEND",
      "who": "L"
     },
     {
      "item": "FLIGHT CONTROLS",
      "val": "CHECKED",
      "who": "L"
     },
     {
      "item": "GROUND PERSONNEL AND EQUIPMENT",
      "val": "CLEAR",
      "who": "L R"
     }
    ]
   }
  },
  "bto": {
   "phase": "bto",
   "name": "BEFORE TAKEOFF",
   "CL": {
    "src": "Appendix 1 Normal Checklist B737-300/500 (Classic)",
    "pdf": "417",
    "page": "Page 1",
    "items": [
     {
      "item": "FLAPS",
      "val": "___,GREEN LIGHT",
      "who": "L"
     },
     {
      "item": "STABILIZER TRIM",
      "val": "___UNITS",
      "who": "L"
     },
     {
      "item": "CABIN",
      "val": "SECURED",
      "who": "L"
     },
     {
      "item": "TRANSPONDER",
      "val": "ON, SET, TA/RA",
      "who": "R"
     },
     {
      "item": "WEATHER RADAR/TERRAIN",
      "val": "ON",
      "who": "L R"
     }
    ]
   },
   "NG": {
    "src": "Appendix 3 Normal Checklist B737-700/800 (NG)",
    "pdf": "422",
    "page": "Page 6",
    "items": [
     {
      "item": "FLAPS",
      "val": "___,GREEN LIGHT",
      "who": "L"
     },
     {
      "item": "STABILIZER TRIM",
      "val": "___UNITS",
      "who": "L"
     },
     {
      "item": "CABIN",
      "val": "SECURED",
      "who": "L"
     },
     {
      "item": "TRANSPONDER",
      "val": "ON, SET, TA/RA",
      "who": "R"
     },
     {
      "item": "WEATHER RADAR/TERRAIN",
      "val": "ON",
      "who": "L R"
     }
    ]
   }
  },
  "to": {
   "phase": "to",
   "name": "AFTER TAKEOFF",
   "CL": {
    "src": "Appendix 1 Normal Checklist B737-300/500 (Classic)",
    "pdf": "417",
    "page": "Page 1",
    "items": [
     {
      "item": "APU",
      "val": "AS REQUIRED",
      "who": "PM"
     },
     {
      "item": "ENGINE BLEEDS",
      "val": "ON",
      "who": "PM"
     },
     {
      "item": "PACKS",
      "val": "AUTO",
      "who": "PM"
     },
     {
      "item": "LANDING GEAR",
      "val": "UP&OFF",
      "who": "PM"
     },
     {
      "item": "FLAPS",
      "val": "UP, NO LIGHTS",
      "who": "PM"
     },
     {
      "item": "AFTER TAKEOFF ALTIMETERS: ALTIMETERS",
      "val": "STD, X-CHECKED",
      "who": "PM"
     }
    ]
   },
   "NG": {
    "src": "Appendix 3 Normal Checklist B737-700/800 (NG)",
    "pdf": "422",
    "page": "Page 6",
    "items": [
     {
      "item": "APU",
      "val": "AS REQUIRED",
      "who": "PM"
     },
     {
      "item": "ENGINE BLEEDS",
      "val": "ON",
      "who": "PM"
     },
     {
      "item": "PACKS",
      "val": "AUTO",
      "who": "PM"
     },
     {
      "item": "LANDING GEAR",
      "val": "UP&OFF",
      "who": "PM"
     },
     {
      "item": "FLAPS",
      "val": "UP, NO LIGHTS",
      "who": "PM"
     },
     {
      "item": "AFTER TAKEOFF ALTIMETERS: ALTIMETERS",
      "val": "STD, X-CHECKED",
      "who": "PM"
     }
    ]
   }
  },
  "desc": {
   "phase": "desc",
   "name": "DESCENT",
   "CL": {
    "src": "Appendix 1 Normal Checklist B737-300/500 (Classic)",
    "pdf": "417",
    "page": "Page 1",
    "items": [
     {
      "item": "PRES-TION",
      "val": "CAB ALT_, LAND ALT__",
      "who": "PM"
     },
     {
      "item": "*PRESSURIZATION (For UP-B3721)",
      "val": "LAND ALT__",
      "who": "PM"
     },
     {
      "item": "RECALL",
      "val": "CHECKED",
      "who": "L R"
     },
     {
      "item": "AUTOBRAKE",
      "val": "SELECTED__",
      "who": "PM"
     },
     {
      "item": "LANDING DATA",
      "val": "VREF__, MINIMUMS__",
      "who": "L R"
     },
     {
      "item": "APP BRIEFING",
      "val": "COMPLETED",
      "who": "PF"
     }
    ]
   },
   "NG": {
    "src": "Appendix 3 Normal Checklist B737-700/800 (NG)",
    "pdf": "422",
    "page": "Page 6",
    "items": [
     {
      "item": "PRESSURIZATION",
      "val": "LAND ALT__",
      "who": "PM"
     },
     {
      "item": "RECALL",
      "val": "CHECKED",
      "who": "L R"
     },
     {
      "item": "AUTOBRAKE",
      "val": "SELECTED__",
      "who": "PM"
     },
     {
      "item": "LANDING DATA",
      "val": "VREF__, MINIMUMS__",
      "who": "L R"
     },
     {
      "item": "APP BRIEFING",
      "val": "COMPLETED",
      "who": "PF"
     }
    ]
   }
  },
  "app": {
   "phase": "app",
   "name": "APPROACH",
   "CL": {
    "src": "Appendix 1 Normal Checklist B737-300/500 (Classic)",
    "pdf": "417",
    "page": "Page 1",
    "items": [
     {
      "item": "ALTIMETERS",
      "val": "QNH/QFE___",
      "who": "L R"
     },
     {
      "item": "*HSI SWITCHES (For UP-B3721)",
      "val": "VOR/ILS",
      "who": "L R"
     },
     {
      "item": "VHF NAV",
      "val": "FREQ__ SET&X-CHECKED",
      "who": "L R"
     }
    ]
   },
   "NG": {
    "src": "Appendix 3 Normal Checklist B737-700/800 (NG)",
    "pdf": "422",
    "page": "Page 6",
    "items": [
     {
      "item": "ALTIMETERS",
      "val": "QNH/QFE___",
      "who": "L R"
     },
     {
      "item": "VHF NAV",
      "val": "FREQ___&X-CHEKED",
      "who": "L R"
     }
    ]
   }
  },
  "shut": {
   "phase": "shut",
   "name": "SHUTDOWN",
   "CL": {
    "src": "Appendix 1 Normal Checklist B737-300/500 (Classic)",
    "pdf": "417",
    "page": "Page 1",
    "items": [
     {
      "item": "FUEL PUMPS",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "PITOT STATIC HEAT",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "HYDRAULIC PANEL",
      "val": "SET",
      "who": "R"
     },
     {
      "item": "FLAPS",
      "val": "UP, NO LIGHTS",
      "who": "R"
     },
     {
      "item": "PARKING BRAKE",
      "val": "AS REQUIRED",
      "who": "L"
     },
     {
      "item": "ENGINE START LEVERS",
      "val": "CUTOFF",
      "who": "L"
     },
     {
      "item": "WEATHER RADAR",
      "val": "OFF",
      "who": "L R"
     },
     {
      "item": "TRANSPONDER",
      "val": "STBY 2000",
      "who": "R"
     }
    ]
   },
   "NG": {
    "src": "Appendix 3 Normal Checklist B737-700/800 (NG)",
    "pdf": "422",
    "page": "Page 6",
    "items": [
     {
      "item": "FUEL PUMPS",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "PROBE HEAT",
      "val": "AUTO",
      "who": "R"
     },
     {
      "item": "HYDRAULIC PANEL",
      "val": "SET",
      "who": "R"
     },
     {
      "item": "FLAPS",
      "val": "UP, NO LIGHTS",
      "who": "R"
     },
     {
      "item": "PARKING BRAKE",
      "val": "AS REQUIRED",
      "who": "L"
     },
     {
      "item": "ENGINE START LEVERS",
      "val": "CUTOFF",
      "who": "L"
     },
     {
      "item": "WEATHER RADAR",
      "val": "OFF",
      "who": "L R"
     },
     {
      "item": "TRANSPONDER",
      "val": "STBY 2000",
      "who": "R"
     }
    ]
   }
  },
  "secure": {
   "phase": "secure",
   "name": "SECURE",
   "CL": {
    "src": "Appendix 1 Normal Checklist B737-300/500 (Classic)",
    "pdf": "417",
    "page": "Page 1",
    "items": [
     {
      "item": "IRS MODE SELECTORS",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "EMERGENCY EXIT LIGHTS",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "WINDOW HEAT",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "PACKS",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "APU/GROUND POWER",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "BATTERY (20 sec delay)",
      "val": "OFF",
      "who": "R"
     }
    ]
   },
   "NG": {
    "src": "Appendix 3 Normal Checklist B737-700/800 (NG)",
    "pdf": "422",
    "page": "Page 6",
    "items": [
     {
      "item": "IRS MODE SELECTORS",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "EMERGENCY EXIT LIGHTS",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "WINDOW HEAT",
      "val": "OFF",
      "who": "R"
     },
     {
      "item": "PACKS",
      "val": "OFF",
      "who": "R"
     }
    ]
   }
  }
 },
 "clTails": [
  "3721",
  "3722",
  "3723",
  "3724",
  "3729"
 ],
 "ngTails": [
  "3725",
  "3730",
  "3731",
  "3732",
  "3733",
  "3734",
  "3735",
  "3736",
  "3741"
 ],
 "mockNames": {
  "ngovh": "NG: Forward / Aft overhead panel (P5)",
  "ngip": "NG: Glareshield (P7) и main panel",
  "ngped": "NG: Control stand и aft electronic panel (P8)",
  "ovh": "Overhead panel (forward + aft)",
  "ip": "Main instrument panel / MCP / Electronic panel",
  "aft": "Aft control stand (pedestal)"
 },
 "img": {
  "ovh": [
   1752,
   2250
  ],
  "ip": [
   2014,
   1054
  ],
  "aft": [
   1228,
   1850
  ],
  "ngovh": [
   1546,
   2576
  ],
  "ngip": [
   1546,
   2576
  ],
  "ngped": [
   1546,
   2576
  ]
 }
};
