/** Real responses from https://api.f1controlroomdocs.com (2025 round 5, Jeddah), arrays cut to 2 items. */
export const V2_EXAMPLES: Record<string, unknown> = {
  "trackmap.trackMap": {
    "meta": {
      "year": 2025,
      "round": 5,
      "scheme": "distance",
      "circuit_key": 149,
      "layout_hash": "9545d78555c17004bded242efdeb1f001ee72d98622638eb0c735ba7080b9afd",
      "geometry_year": 2025,
      "source": "2025 R5 Q VER pole lap",
      "point_count": 1500,
      "position_unit": "1/10 m"
    },
    "points": {
      "x": [
        -1298.9,
        -1312.0
      ],
      "y": [
        238.0,
        274.9
      ],
      "z": [
        118.0,
        118.0
      ],
      "distance": [
        0.16,
        4.23
      ]
    },
    "corners": [
      {
        "number": 1,
        "letter": "",
        "angle": 69.1,
        "distance": 482.2,
        "x": -2908.5,
        "y": 4757.5
      },
      {
        "number": 2,
        "letter": "",
        "angle": 40.8,
        "distance": 535.8,
        "x": -3463.2,
        "y": 4834.6
      }
    ],
    "mini_sectors": {
      "boundaries": [
        0.0,
        244.33
      ]
    },
    "drs_zones": [
      {
        "start_m": 0.2,
        "end_m": 381.3
      },
      {
        "start_m": 3651.0,
        "end_m": 4144.9
      }
    ],
    "data_source": "fastf1"
  },
  "trackmap.miniSectors": {
    "meta": {
      "year": 2025,
      "round": 5,
      "session": "R",
      "scheme": "distance",
      "lap": "fastest",
      "sector_count": 25,
      "circuit_key": 149,
      "layout_hash": "9545d78555c17004bded242efdeb1f001ee72d98622638eb0c735ba7080b9afd"
    },
    "boundaries": [
      0.0,
      244.33
    ],
    "labels": [],
    "drivers": {
      "VER": {
        "lap_number": 49,
        "lap_time": 91.8,
        "lap_time_source": "telemetry",
        "sector_times": [
          2.679,
          3.996
        ]
      },
      "NOR": {
        "lap_number": 41,
        "lap_time": 91.601,
        "lap_time_source": "telemetry",
        "sector_times": [
          2.719,
          4.102
        ]
      }
    },
    "fastest_per_sector": [
      {
        "sector": 1,
        "driver": "VER",
        "time": 2.679
      },
      {
        "sector": 2,
        "driver": "VER",
        "time": 3.996
      }
    ],
    "gaps": {
      "VER": [
        0.0,
        0.0
      ],
      "NOR": [
        0.04,
        0.106
      ]
    },
    "data_source": "fastf1"
  },
  "trackmap.delta": {
    "meta": {
      "year": 2025,
      "round": 5,
      "session": "R",
      "lap": "fastest",
      "circuit_key": 149,
      "layout_hash": "9545d78555c17004bded242efdeb1f001ee72d98622638eb0c735ba7080b9afd",
      "point_count": 1500,
      "delta_sign": "positive = cmp slower than ref"
    },
    "ref": {
      "driver": "VER",
      "lap_number": 49,
      "lap_time": 91.8,
      "lap_time_source": "telemetry"
    },
    "cmp": {
      "driver": "NOR",
      "lap_number": 41,
      "lap_time": 91.601,
      "lap_time_source": "telemetry"
    },
    "distance": [
      0.16,
      4.23
    ],
    "delta": [
      0.0,
      0.0
    ],
    "data_source": "fastf1"
  },
  "chaos.race": {
    "meta": {
      "year": 2025,
      "round": 5,
      "circuit": "jeddah",
      "circuit_type": "street"
    },
    "model": {
      "model": "beta_binomial",
      "size": "",
      "run_id": 51,
      "race_key": "2025-05",
      "context_rows": 26,
      "calibration": "none (Beta-Binomial posterior)",
      "calibrated": false,
      "is_fallback": true,
      "fallback_reason": "no calibrated Kumo run exists for this race (Kumo disabled or not run yet); baseline served",
      "selected_by": "default order: calibrated Kumo, then baseline",
      "interval": "beta_posterior_p10_p90",
      "updated": "2026-11-30T18:37:56.573272+00:00"
    },
    "targets": {
      "sc_vsc_red": {
        "probability": 0.13675,
        "p10": 0.02298,
        "p90": 0.28946
      },
      "dnf_mechanical": {
        "probability": 0.01954,
        "p10": 0.0,
        "p90": 0.06096
      },
      "dnf_incident": {
        "probability": 0.01954,
        "p10": 0.0,
        "p90": 0.06096
      },
      "slow_stop": {
        "probability": 0.01954,
        "p10": 0.0,
        "p90": 0.06096
      },
      "unlucky_stop": {
        "probability": 0.01954,
        "p10": 0.0,
        "p90": 0.06096
      }
    },
    "chaos_index": 0.1024,
    "chaos_index_band": {
      "p10": 0.0041,
      "p90": 0.2187,
      "note": "sums of per-entity p10/p90: a wide, conservative band, not a joint interval"
    },
    "index_targets": [
      "sc_vsc_red",
      "dnf_mechanical"
    ],
    "expected_events": {
      "sc_vsc_red": {
        "value": 0.0971,
        "p10": 0.0041,
        "p90": 0.2135,
        "source": "sum of 10 lap windows"
      },
      "dnf_mechanical": {
        "value": 0.0026,
        "p10": 0.0,
        "p90": 0.0026,
        "source": "sum of 20 drivers"
      },
      "dnf_incident": {
        "value": 0.0026,
        "p10": 0.0,
        "p90": 0.0026,
        "source": "sum of 20 drivers"
      },
      "slow_stop": {
        "value": 0.0026,
        "p10": 0.0,
        "p90": 0.0026,
        "source": "sum of 20 drivers"
      },
      "unlucky_stop": {
        "value": 0.0026,
        "p10": 0.0,
        "p90": 0.0026,
        "source": "sum of 20 drivers"
      }
    },
    "factors": [
      {
        "target": "sc_vsc_red",
        "label": "Safety car, VSC or red flag",
        "predicted": 0.13675,
        "reference": 0.1538,
        "reference_name": "street circuits",
        "difference": -0.0171,
        "direction": "lower",
        "circuit_history": {
          "races_with_event": 0,
          "races": 1
        },
        "text": "Safety car, VSC or red flag: 14% here vs 15% typical for street circuits; happened in 0 of 1 past races at this circuit"
      },
      {
        "target": "dnf_mechanical",
        "label": "Mechanical retirement",
        "predicted": 0.01954,
        "reference": 0.022,
        "reference_name": "street circuits",
        "difference": -0.0024,
        "direction": "lower",
        "circuit_history": {
          "races_with_event": 0,
          "races": 1
        },
        "text": "Mechanical retirement: 2% here vs 2% typical for street circuits; happened in 0 of 1 past races at this circuit"
      }
    ],
    "data_source": "fastf1"
  },
  "chaos.drivers": {
    "meta": {
      "year": 2025,
      "round": 5,
      "circuit": "jeddah",
      "circuit_type": "street"
    },
    "model": {
      "model": "beta_binomial",
      "size": "",
      "run_id": 51,
      "race_key": "2025-05",
      "context_rows": 26,
      "calibration": "none (Beta-Binomial posterior)",
      "calibrated": false,
      "is_fallback": true,
      "fallback_reason": "no calibrated Kumo run exists for this race (Kumo disabled or not run yet); baseline served",
      "selected_by": "default order: calibrated Kumo, then baseline",
      "interval": "beta_posterior_p10_p90",
      "updated": "2026-11-30T18:37:56.573272+00:00"
    },
    "ranked_by": "combined retirement probability, highest first",
    "note": "Unlucky stop is mostly luck and team strategy: a tendency with a wide interval, never a skill rating.",
    "drivers": [
      {
        "driver": "#6",
        "team": "",
        "targets": {
          "dnf_mechanical": {
            "probability": 0.00064,
            "p10": 0.0,
            "p90": 0.00064
          },
          "dnf_incident": {
            "probability": 0.00064,
            "p10": 0.0,
            "p90": 0.00064
          },
          "slow_stop": {
            "probability": 0.00064,
            "p10": 0.0,
            "p90": 0.00064
          },
          "unlucky_stop": {
            "probability": 0.00064,
            "p10": 0.0,
            "p90": 0.00064
          }
        }
      },
      {
        "driver": "#30",
        "team": "",
        "targets": {
          "dnf_mechanical": {
            "probability": 0.00045,
            "p10": 0.0,
            "p90": 0.00045
          },
          "dnf_incident": {
            "probability": 0.00045,
            "p10": 0.0,
            "p90": 0.00045
          },
          "slow_stop": {
            "probability": 0.00045,
            "p10": 0.0,
            "p90": 0.00045
          },
          "unlucky_stop": {
            "probability": 0.00045,
            "p10": 0.0,
            "p90": 0.00045
          }
        }
      }
    ],
    "data_source": "fastf1"
  },
  "chaos.laps": {
    "meta": {
      "year": 2025,
      "round": 5,
      "circuit": "jeddah",
      "circuit_type": "street",
      "window_size": 5,
      "total_laps": 50,
      "total_laps_note": "latest known race length: the median of past races until this race has run"
    },
    "model": {
      "model": "beta_binomial",
      "size": "",
      "run_id": 51,
      "race_key": "2025-05",
      "context_rows": 26,
      "calibration": "none (Beta-Binomial posterior)",
      "calibrated": false,
      "is_fallback": true,
      "fallback_reason": "no calibrated Kumo run exists for this race (Kumo disabled or not run yet); baseline served",
      "selected_by": "default order: calibrated Kumo, then baseline",
      "interval": "beta_posterior_p10_p90",
      "updated": "2026-11-30T18:37:56.573272+00:00"
    },
    "target": "sc_vsc_red",
    "strip": [
      0.07814,
      0.00211
    ],
    "windows": [
      {
        "window": 1,
        "lap_start": 1,
        "lap_end": 5,
        "targets": {
          "sc_vsc_red": {
            "probability": 0.07814,
            "p10": 0.00413,
            "p90": 0.19449
          },
          "dnf_mechanical": {
            "probability": 0.01954,
            "p10": 0.0,
            "p90": 0.06096
          },
          "dnf_incident": {
            "probability": 0.01954,
            "p10": 0.0,
            "p90": 0.06096
          },
          "slow_stop": {
            "probability": 0.01954,
            "p10": 0.0,
            "p90": 0.06096
          },
          "unlucky_stop": {
            "probability": 0.01954,
            "p10": 0.0,
            "p90": 0.06096
          }
        }
      },
      {
        "window": 2,
        "lap_start": 6,
        "lap_end": 10,
        "targets": {
          "sc_vsc_red": {
            "probability": 0.00211,
            "p10": 0.0,
            "p90": 0.00211
          },
          "dnf_mechanical": {
            "probability": 0.00019,
            "p10": 0.0,
            "p90": 0.00019
          },
          "dnf_incident": {
            "probability": 0.00019,
            "p10": 0.0,
            "p90": 0.00019
          },
          "slow_stop": {
            "probability": 0.00019,
            "p10": 0.0,
            "p90": 0.00019
          },
          "unlucky_stop": {
            "probability": 0.00019,
            "p10": 0.0,
            "p90": 0.00019
          }
        }
      }
    ],
    "data_source": "fastf1"
  },
  "chaos.circuits": {
    "count": 32,
    "history_url": "/api/chaos/circuits/<slug>/history/",
    "circuits": [
      {
        "slug": "bahrain",
        "name": "Bahrain International Circuit",
        "type": "permanent",
        "aliases": [
          "Sakhir",
          "Bahrain"
        ],
        "circuit_key": 63,
        "length_m": 5370.0,
        "corners": 15,
        "stored": true
      },
      {
        "slug": "baku",
        "name": "Baku City Circuit",
        "type": "street",
        "aliases": [
          "Baku",
          "Azerbaijan Grand Prix"
        ],
        "circuit_key": 144,
        "length_m": 5937.1,
        "corners": 20,
        "stored": true
      }
    ]
  },
  "chaos.circuitsSummary": {
    "count": 32,
    "circuits": [
      {
        "slug": "bahrain",
        "name": "Bahrain International Circuit",
        "type": "permanent",
        "summary": {
          "races": 2,
          "safety_car_rate": 0.0,
          "vsc_rate": 0.0,
          "red_flag_rate": 0.0,
          "any_neutralisation_rate": 0.0,
          "mean_mechanical_dnfs": 0.0,
          "mean_incident_dnfs": 0.0
        }
      },
      {
        "slug": "baku",
        "name": "Baku City Circuit",
        "type": "street",
        "summary": {
          "races": 3,
          "safety_car_rate": 0.6667,
          "vsc_rate": 0.0,
          "red_flag_rate": 0.0,
          "any_neutralisation_rate": 0.6667,
          "mean_mechanical_dnfs": 0.0,
          "mean_incident_dnfs": 0.0
        }
      }
    ],
    "unmatched_circuits": [
      "unknown"
    ],
    "note": "rates are the share of that circuit's stored races with the event; mean_* are per race; circuits with no races have races=0 and null rates"
  },
  "chaos.circuitHistory": {
    "circuit": {
      "slug": "jeddah",
      "name": "Jeddah Corniche Circuit",
      "type": "street",
      "length_m": 6108.2,
      "corners": 27,
      "wall_proximity": null,
      "overtaking_index": null,
      "elevation_range_m": null
    },
    "summary": {
      "races": 2,
      "safety_car_rate": 0.5,
      "vsc_rate": 0.0,
      "red_flag_rate": 0.0,
      "any_neutralisation_rate": 0.5,
      "mean_mechanical_dnfs": 0.0,
      "mean_incident_dnfs": 0.0
    },
    "races": [
      {
        "year": 2024,
        "round": 2,
        "safety_cars": 0,
        "vscs": 0,
        "red_flags": 0,
        "neutralisation_laps": [],
        "dnf_mechanical": 0,
        "dnf_incident": 0,
        "slow_stops": 0,
        "unlucky_stops": 0
      },
      {
        "year": 2025,
        "round": 5,
        "safety_cars": 1,
        "vscs": 0,
        "red_flags": 0,
        "neutralisation_laps": [
          1
        ],
        "dnf_mechanical": 0,
        "dnf_incident": 0,
        "slow_stops": 0,
        "unlucky_stops": 0
      }
    ]
  },
  "chaos.driverProfile": {
    "driver": "VER",
    "last_team": "Red Bull Racing",
    "seasons": [
      2025,
      2026
    ],
    "races": 3,
    "label": "Tendencies, not skill ratings: shrunk toward the team and field average; read the interval, which is wide for few races.",
    "tendencies": {
      "dnf_mechanical": {
        "label": "Mechanical retirement",
        "tendency": 0.0,
        "p10": 0.0,
        "p90": 0.0,
        "races_with_event": 0,
        "races": 3
      },
      "dnf_incident": {
        "label": "Accident or collision retirement",
        "tendency": 0.0,
        "p10": 0.0,
        "p90": 0.0,
        "races_with_event": 0,
        "races": 3
      },
      "slow_stop": {
        "label": "Slow pit stop",
        "tendency": 0.0,
        "p10": 0.0,
        "p90": 0.0,
        "races_with_event": 0,
        "races": 3
      },
      "unlucky_stop": {
        "label": "Unlucky pit stop (stop then SC/VSC)",
        "tendency": 0.0972,
        "p10": 0.0127,
        "p90": 0.2158,
        "races_with_event": 1,
        "races": 3
      }
    }
  },
  "chaos.model": {
    "current_runs": [
      {
        "id": 47,
        "model": "kumo_tabular",
        "size": "small",
        "race_key": "2025-24",
        "context_rows": 1510,
        "git_sha": "",
        "updated": "2026-11-25T08:45:58.075646+00:00",
        "calibrated": null,
        "interval": "context_bagging_p10_p90",
        "calibration": "none fitted"
      },
      {
        "id": 52,
        "model": "beta_binomial",
        "size": "",
        "race_key": "2026-01",
        "context_rows": 46,
        "git_sha": "",
        "updated": "2026-11-30T21:48:55.352156+00:00",
        "calibrated": null,
        "interval": null,
        "calibration": null
      }
    ],
    "backtest": {
      "run_id": 2,
      "seasons": [
        2024,
        2025
      ],
      "models": [
        "beta_binomial",
        "lightgbm"
      ],
      "skipped_models": {},
      "prior_strength": {
        "2024": 16.0,
        "2025": 16.0
      },
      "canada_check": {
        "ok": null,
        "line": "Canada SC rate: not enough races (2) to check against 60%"
      },
      "races": 66,
      "results": {
        "kumo": {
          "race|sc_vsc_red": {
            "n": 46,
            "auc": 0.8518518518518519,
            "ece": 0.0846,
            "bins": [
              {
                "n": 19,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0,
                "mean_pred": 0.001773466181092724
              },
              {
                "n": 5,
                "hi": 0.7,
                "lo": 0.6,
                "frac_pos": 0.6,
                "mean_pred": 0.6605392456054687
              }
            ],
            "brier": 0.13291779502967313,
            "log_loss": 0.4084123610660419,
            "base_rate": 0.41304347826086957
          },
          "race|unlucky_stop": {
            "n": 46,
            "auc": null,
            "ece": 0.441,
            "bins": [
              {
                "n": 10,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0,
                "mean_pred": 0.034911510068923235
              },
              {
                "n": 8,
                "hi": 0.2,
                "lo": 0.1,
                "frac_pos": 0.0,
                "mean_pred": 0.14104963652789593
              }
            ],
            "brier": 0.32895983016866304,
            "log_loss": 1.0621962973064507,
            "base_rate": 0.0
          },
          "driver|unlucky_stop": {
            "n": 918,
            "auc": null,
            "ece": 0.0418,
            "bins": [
              {
                "n": 854,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0,
                "mean_pred": 0.031121107165110615
              },
              {
                "n": 54,
                "hi": 0.2,
                "lo": 0.1,
                "frac_pos": 0.0,
                "mean_pred": 0.14129957749887748
              }
            ],
            "brier": 0.004562423512860168,
            "log_loss": 0.04480889892976229,
            "base_rate": 0.0
          },
          "lap_window|sc_vsc_red": {
            "n": 579,
            "auc": 0.4460123400365631,
            "ece": 0.1137,
            "bins": [
              {
                "n": 57,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.07017543859649122,
                "mean_pred": 0.07474437695846223
              },
              {
                "n": 270,
                "hi": 0.2,
                "lo": 0.1,
                "frac_pos": 0.07407407407407407,
                "mean_pred": 0.13352294475943954
              }
            ],
            "brier": 0.07007413746015309,
            "log_loss": 0.28446982325903586,
            "base_rate": 0.055267702936096716
          },
          "lap_window|unlucky_stop": {
            "n": 579,
            "auc": null,
            "ece": 0.0333,
            "bins": [
              {
                "n": 555,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0,
                "mean_pred": 0.01813202513390229
              },
              {
                "n": 13,
                "hi": 0.4,
                "lo": 0.3,
                "frac_pos": 0.0,
                "mean_pred": 0.3172986301092001
              }
            ],
            "brier": 0.006840720558493324,
            "log_loss": 0.03802484121661358,
            "base_rate": 0.0
          }
        },
        "lightgbm": {
          "race|sc_vsc_red": {
            "n": 46,
            "auc": 0.4327485380116959,
            "ece": 0.2392,
            "bins": [
              {
                "n": 24,
                "hi": 0.5,
                "lo": 0.4,
                "frac_pos": 0.5833333333333334,
                "mean_pred": 0.48502286398121236
              },
              {
                "n": 14,
                "hi": 0.6,
                "lo": 0.5,
                "frac_pos": 0.0,
                "mean_pred": 0.557655287028055
              }
            ],
            "brier": 0.2640524636394875,
            "log_loss": 0.7214385889290186,
            "base_rate": 0.41304347826086957
          },
          "race|unlucky_stop": {
            "n": 46,
            "auc": null,
            "ece": 0.0224,
            "bins": [
              {
                "n": 46,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0,
                "mean_pred": 0.02244217843808835
              }
            ],
            "brier": 0.0005113103335423906,
            "log_loss": 0.02270184002401184,
            "base_rate": 0.0
          },
          "driver|unlucky_stop": {
            "n": 918,
            "auc": null,
            "ece": 0.1354,
            "bins": [
              {
                "n": 640,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0,
                "mean_pred": 0.012089932530613709
              },
              {
                "n": 69,
                "hi": 0.2,
                "lo": 0.1,
                "frac_pos": 0.0,
                "mean_pred": 0.14127787841351103
              }
            ],
            "brier": 0.08017872279085149,
            "log_loss": 0.26893601088298885,
            "base_rate": 0.0
          },
          "lap_window|sc_vsc_red": {
            "n": 579,
            "auc": 0.723548903107861,
            "ece": 0.0391,
            "bins": [
              {
                "n": 474,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0379746835443038,
                "mean_pred": 0.016158625204052885
              },
              {
                "n": 64,
                "hi": 0.2,
                "lo": 0.1,
                "frac_pos": 0.15625,
                "mean_pred": 0.14666796455120878
              }
            ],
            "brier": 0.058518022067585065,
            "log_loss": 0.2300623474016532,
            "base_rate": 0.055267702936096716
          },
          "lap_window|unlucky_stop": {
            "n": 579,
            "auc": null,
            "ece": 0.0147,
            "bins": [
              {
                "n": 553,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0,
                "mean_pred": 0.0014787275874195017
              },
              {
                "n": 20,
                "hi": 0.3,
                "lo": 0.2,
                "frac_pos": 0.0,
                "mean_pred": 0.22363577775295562
              }
            ],
            "brier": 0.005037438751390522,
            "log_loss": 0.018760671472816574,
            "base_rate": 0.0
          }
        },
        "beta_binomial": {
          "race|sc_vsc_red": {
            "n": 46,
            "auc": 0.30214424951267055,
            "ece": 0.3169,
            "bins": [
              {
                "n": 6,
                "hi": 0.2,
                "lo": 0.1,
                "frac_pos": 0.6666666666666666,
                "mean_pred": 0.18113912231559293
              },
              {
                "n": 16,
                "hi": 0.3,
                "lo": 0.2,
                "frac_pos": 0.5,
                "mean_pred": 0.2243833017077799
              }
            ],
            "brier": 0.31187031855393627,
            "log_loss": 0.842113511003203,
            "base_rate": 0.41304347826086957
          },
          "race|unlucky_stop": {
            "n": 46,
            "auc": null,
            "ece": 0.2517,
            "bins": [
              {
                "n": 24,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0,
                "mean_pred": 0.023998607806324432
              },
              {
                "n": 22,
                "hi": 0.6,
                "lo": 0.5,
                "frac_pos": 0.0,
                "mean_pred": 0.5
              }
            ],
            "brier": 0.1198806357461122,
            "log_loss": 0.3441867402138239,
            "base_rate": 0.0
          },
          "driver|unlucky_stop": {
            "n": 918,
            "auc": null,
            "ece": 0.2394,
            "bins": [
              {
                "n": 479,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0,
                "mean_pred": 0.0004988191279796387
              },
              {
                "n": 439,
                "hi": 0.6,
                "lo": 0.5,
                "frac_pos": 0.0,
                "mean_pred": 0.5
              }
            ],
            "brier": 0.11955364700444185,
            "log_loss": 0.3317327568016524,
            "base_rate": 0.0
          },
          "lap_window|sc_vsc_red": {
            "n": 579,
            "auc": 0.4826325411334552,
            "ece": 0.2432,
            "bins": [
              {
                "n": 258,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.05426356589147287,
                "mean_pred": 0.01987489480146293
              },
              {
                "n": 42,
                "hi": 0.2,
                "lo": 0.1,
                "frac_pos": 0.19047619047619047,
                "mean_pred": 0.13210047536703673
              }
            ],
            "brier": 0.15481011947101245,
            "log_loss": 0.47074416246343626,
            "base_rate": 0.055267702936096716
          },
          "lap_window|unlucky_stop": {
            "n": 579,
            "auc": null,
            "ece": 0.2421,
            "bins": [
              {
                "n": 300,
                "hi": 0.1,
                "lo": 0.0,
                "frac_pos": 0.0,
                "mean_pred": 0.0022280088746427624
              },
              {
                "n": 279,
                "hi": 0.6,
                "lo": 0.5,
                "frac_pos": 0.0,
                "mean_pred": 0.5
              }
            ],
            "brier": 0.12049145973722972,
            "log_loss": 0.3351707677212937,
            "base_rate": 0.0
          }
        }
      },
      "per_season": {
        "kumo": {
          "race|sc_vsc_red": {
            "2024": {
              "n": 22,
              "auc": 0.9058823529411765,
              "brier": 0.08379598881724327,
              "log_loss": 0.23751460359426926,
              "base_rate": 0.22727272727272727
            },
            "2025": {
              "n": 24,
              "auc": 0.6928571428571428,
              "brier": 0.1779461173910671,
              "log_loss": 0.5650686387485001,
              "base_rate": 0.5833333333333334
            }
          },
          "race|unlucky_stop": {
            "2024": {
              "n": 22,
              "auc": null,
              "brier": 0.017485763554003275,
              "log_loss": 0.11772242679476319,
              "base_rate": 0.0
            },
            "2025": {
              "n": 24,
              "auc": null,
              "brier": 0.6144777245654345,
              "log_loss": 1.9279640119421646,
              "base_rate": 0.0
            }
          },
          "driver|unlucky_stop": {
            "2024": {
              "n": 439,
              "auc": null,
              "brier": 0.0005049808345170633,
              "log_loss": 0.022104054266089367,
              "base_rate": 0.0
            },
            "2025": {
              "n": 479,
              "auc": null,
              "brier": 0.008281040080276917,
              "log_loss": 0.0656177231622308,
              "base_rate": 0.0
            }
          },
          "lap_window|sc_vsc_red": {
            "2024": {
              "n": 279,
              "auc": 0.6029739776951673,
              "brier": 0.07019906719353373,
              "log_loss": 0.29786890307156433,
              "base_rate": 0.035842293906810034
            },
            "2025": {
              "n": 300,
              "auc": 0.5567364290385873,
              "brier": 0.06995795280810908,
              "log_loss": 0.2720086790333844,
              "base_rate": 0.07333333333333333
            }
          },
          "lap_window|unlucky_stop": {
            "2024": {
              "n": 279,
              "auc": null,
              "brier": 0.00010070731808910684,
              "log_loss": 0.008880514193803948,
              "base_rate": 0.0
            },
            "2025": {
              "n": 300,
              "auc": null,
              "brier": 0.013108932872069249,
              "log_loss": 0.06512906534782655,
              "base_rate": 0.0
            }
          }
        },
        "lightgbm": {
          "race|sc_vsc_red": {
            "2024": {
              "n": 22,
              "auc": 0.9058823529411765,
              "brier": 0.28405232856449475,
              "log_loss": 0.761669899635177,
              "base_rate": 0.22727272727272727
            },
            "2025": {
              "n": 24,
              "auc": 0.6785714285714286,
              "brier": 0.2457192541248975,
              "log_loss": 0.6845598874483735,
              "base_rate": 0.5833333333333334
            }
          },
          "race|unlucky_stop": {
            "2024": {
              "n": 22,
              "auc": null,
              "brier": 0.00045508296552554677,
              "log_loss": 0.02130938123126289,
              "base_rate": 0.0
            },
            "2025": {
              "n": 24,
              "auc": null,
              "brier": 0.0005628520875578309,
              "log_loss": 0.023978260584031703,
              "base_rate": 0.0
            }
          },
          "driver|unlucky_stop": {
            "2024": {
              "n": 439,
              "auc": null,
              "brier": 5.740028343426645e-06,
              "log_loss": 0.0015611203349720382,
              "base_rate": 0.0
            },
            "2025": {
              "n": 479,
              "auc": null,
              "brier": 0.15365667567757602,
              "log_loss": 0.5139831443915053,
              "base_rate": 0.0
            }
          },
          "lap_window|sc_vsc_red": {
            "2024": {
              "n": 279,
              "auc": 0.8464684014869889,
              "brier": 0.04250864335313414,
              "log_loss": 0.1420812168387024,
              "base_rate": 0.035842293906810034
            },
            "2025": {
              "n": 300,
              "auc": 0.6350555918901243,
              "brier": 0.07340674427202444,
              "log_loss": 0.31188479882519743,
              "base_rate": 0.07333333333333333
            }
          },
          "lap_window|unlucky_stop": {
            "2024": {
              "n": 279,
              "auc": null,
              "brier": 1.0870294549340918e-07,
              "log_loss": 7.265978662301463e-05,
              "base_rate": 0.0
            },
            "2025": {
              "n": 300,
              "auc": null,
              "brier": 0.009722155696444397,
              "log_loss": 0.03614052234097658,
              "base_rate": 0.0
            }
          }
        },
        "beta_binomial": {
          "race|sc_vsc_red": {
            "2024": {
              "n": 22,
              "auc": 0.5,
              "brier": 0.25,
              "log_loss": 0.6931471805599453,
              "base_rate": 0.22727272727272727
            },
            "2025": {
              "n": 24,
              "auc": 0.44642857142857145,
              "brier": 0.3685847772283779,
              "log_loss": 0.9786659805761891,
              "base_rate": 0.5833333333333334
            }
          },
          "race|unlucky_stop": {
            "2024": {
              "n": 22,
              "auc": null,
              "brier": 0.25,
              "log_loss": 0.6931471805599453,
              "base_rate": 0.0
            },
            "2025": {
              "n": 24,
              "auc": null,
              "brier": 0.0006045518467150496,
              "log_loss": 0.024306336563212683,
              "base_rate": 0.0
            }
          },
          "driver|unlucky_stop": {
            "2024": {
              "n": 439,
              "auc": null,
              "brier": 0.25,
              "log_loss": 0.6931471805599454,
              "base_rate": 0.0
            },
            "2025": {
              "n": 479,
              "auc": null,
              "brier": 5.176410806186418e-07,
              "log_loss": 0.0004990782423817914,
              "base_rate": 0.0
            }
          },
          "lap_window|sc_vsc_red": {
            "2024": {
              "n": 279,
              "auc": 0.5,
              "brier": 0.25,
              "log_loss": 0.6931471805599453,
              "base_rate": 0.035842293906810034
            },
            "2025": {
              "n": 300,
              "auc": 0.7068345323741008,
              "brier": 0.06628353057905402,
              "log_loss": 0.2639093556336828,
              "base_rate": 0.07333333333333333
            }
          },
          "lap_window|unlucky_stop": {
            "2024": {
              "n": 279,
              "auc": null,
              "brier": 0.25,
              "log_loss": 0.6931471805599453,
              "base_rate": 0.0
            },
            "2025": {
              "n": 300,
              "auc": null,
              "brier": 4.851729285336605e-05,
              "log_loss": 0.002252703781347802,
              "base_rate": 0.0
            }
          }
        }
      },
      "note": "overall = pooled leave-one-season-out predictions; bins are the 10-bin reliability table"
    }
  },
  "stewards.ask": "event: status\ndata: {\"phase\": \"searching\"}\n\nevent: token\ndata: {\"text\": \"Each driver may use no more than 3 engines (ICE) per Championship [E3].\"}\n\nevent: citations\ndata: [{\"id\": \"E3\", \"year\": 2026, \"doc_type\": \"sporting_regs\", \"article\": \"B8.2.2\", \"page\": 67}]\n\nevent: done\ndata: {\"task_key\": \"assistant:...\"}"
};
