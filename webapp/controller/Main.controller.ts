import NumberFormat from "sap/ui/core/format/NumberFormat";
import Base from "./Base.controller";
import formatMessage from "sap/base/strings/formatMessage";
import type { ProcessFlowNode, UserReview } from "base/types/pages/main";
import JSONModel from "sap/ui/model/json/JSONModel";
import type VizFrame from "sap/viz/ui5/controls/VizFrame";
import Format from "sap/viz/ui5/api/env/Format";
import ChartFormatter from "sap/viz/ui5/format/ChartFormatter";

/**
 * @namespace base.controller
 */
export default class Main extends Base {
  override onInit(): void | undefined {
    const processData = {
      Nodes: [
        {
          id: "1",
          lane: "0",
          title: "Raw material: From stock",
          titleAbbreviation: "RMS",
          children: [10, 11],
          isTitleClickable: true,
          state: "Positive",
          stateText: "Delivered",
          texts: ["Raw material from stock"],
        },
        {
          id: "2",
          lane: "0",
          title: "Raw material: Purchased",
          titleAbbreviation: "RMP",
          children: [10, 11],
          isTitleClickable: true,
          state: "Positive",
          stateText: "Delivered",
          texts: ["Raw material from purchase"],
        },
        {
          id: "3",
          lane: "0",
          title: "Spare parts: Purchased",
          titleAbbreviation: "SPP",
          children: [41],
          isTitleClickable: true,
          state: "Negative",
          stateText: "Not delivered",
          focused: true,
          texts: ["Spare parts for ice dispenser"],
        },
        {
          id: "10",
          lane: "1",
          title: "Manufacturing: Freezer",
          titleAbbreviation: "MAF",
          children: [20],
          state: "Positive",
          stateText: "Finished",
          texts: ["Vaporizer", "Compressor"],
        },
        {
          id: "11",
          lane: "1",
          title: "Manufacturing: Electronic parts",
          titleAbbreviation: "MAE",
          children: [20],
          state: "Positive",
          stateText: "Finished",
          texts: ["Control unit", "Cabling"],
        },
        {
          id: "12",
          lane: "1",
          title: "Manufacturing: Case",
          titleAbbreviation: "MAC",
          children: [21],
          state: "Positive",
          stateText: "Finished",
          texts: ["Case", "Mechanical parts"],
        },
        {
          id: "13",
          lane: "1",
          title: "Manufacturing: Ice dispenser",
          titleAbbreviation: "MAID",
          children: [21],
          state: "Negative",
          stateText: "Not finished",
          texts: [],
        },
        {
          id: "20",
          lane: "2",
          title: "Assembly: Main unit",
          titleAbbreviation: "AMU",
          children: [22],
          state: "Positive",
          stateText: "Finished",
          texts: ["Freezer", "Electronic parts"],
        },
        {
          id: "21",
          lane: "2",
          title: "Assembly: Case with dispenser",
          titleAbbreviation: "ASP",
          children: [22],
          state: "Critical",
          stateText: "At risk",
          texts: ["Assembly ice dispenser", "with the case"],
        },
        {
          id: "22",
          lane: "2",
          title: "Assembly: Final",
          titleAbbreviation: "ASF",
          children: [41],
          state: "Critical",
          stateText: "At risk",
          texts: [],
        },
        {
          id: "30",
          lane: "3",
          title: "Marketing campaign",
          titleAbbreviation: "MC",
          children: [41],
          state: "Positive",
          stateText: "Done",
          texts: [],
        },
        {
          id: "31",
          lane: "3",
          title: "Campaign evaluation",
          titleAbbreviation: "CE",
          children: [41],
          state: "Neutral",
          stateText: "Pending",
          texts: ["Results not completed"],
        },
        {
          id: "41",
          lane: "4",
          title: "Delivery",
          titleAbbreviation: "DEL",
          focused: true,
          children: [51],
          state: "Critical",
          stateText: "At risk",
          texts: [],
        },
        {
          id: "51",
          lane: "5",
          title: "Invoice",
          titleAbbreviation: "INV",
          children: null,
          state: "Planned",
          texts: [],
        },
      ],
      Lanes: [
        {
          id: "0",
          icon: "sap-icon://cart-3",
          label: "Order",
          position: 0,
        },
        {
          id: "1",
          icon: "sap-icon://factory",
          label: "Manufacturing",
          position: 1,
        },
        {
          id: "2",
          icon: "sap-icon://puzzle",
          label: "Assembly",
          position: 2,
        },
        {
          id: "3",
          icon: "sap-icon://marketing-campaign",
          label: "Marketing",
          position: 3,
        },
        {
          id: "4",
          icon: "sap-icon://shipping-status",
          label: "Delivery",
          position: 4,
        },
        {
          id: "5",
          icon: "sap-icon://payment-approval",
          label: "Payment",
          position: 5,
        },
      ],
    };

    const processModel = new JSONModel(processData);

    const userReviews = {
      UserReviews: [
        {
          user: "",
          userPic: "images/Alain_Chevalier.png",
          rating: 10,
          quote: "",
          date: "now",
          template: true,
        },
        {
          user: "Alain Chevalier",
          userPic: "images/Alain_Chevalier.png",
          rating: 10,
          quote:
            "Super! I've waited years for a product like this, and it's finally here. Can't wait to try all the flavors that were delivered!",
          date: "2025-01-31",
          template: false,
        },
        {
          user: "Donna Moore",
          userPic: "images/Donna_Moore.png",
          rating: 9.5,
          quote: "Magnificent! Ice cream from this machine is simply delicious.",
          date: "2025-04-30",
          template: false,
        },
        {
          user: "Elena Petrova",
          userPic: "images/Elena_Petrova.png",
          rating: 6,
          quote: "I've tasted better, and I've tasted worse. It's acceptable by my standards.",
          date: "2024-08-31",
          template: false,
        },
        {
          user: "John Miller",
          userPic: "images/John_Miller.png",
          rating: 7,
          quote:
            "Having this smart little helper at home making ice cream for me, I have time to soak in the tub. Awesome!",
          date: "2024-02-28",
          template: false,
        },
        {
          user: "Julie Armstrong",
          userPic: "images/Julie_Armstrong.png",
          rating: 5,
          quote:
            "I was so happy when it arrived. Too bad the company hasn't invested more in the technology. However, I was underwhelmed by the ice cream expulsion pressure.",
          date: "2023-05-31",
          template: false,
        },
        {
          user: "Laurent Dubois",
          userPic: "images/Laurent_Dubois.png",
          rating: 8,
          quote: "Nice! I can make my own tomato ice cream.",
          date: "2023-05-31",
          template: false,
        },
        {
          user: "Monique Legrand",
          userPic: "images/Monique_Legrand.png",
          rating: 2,
          quote:
            "Unfortunately, this appliance only comes with a limited range of flavors, none of which I like and the ice cream it makes is way too cold. Such a shame.",
          date: "2023-08-09",
          template: false,
        },
        {
          user: "Richard Wilson",
          userPic: "images/Richard_Wilson.png",
          rating: 4.5,
          quote:
            "Ice Cream, you scream. Because it's too damn cold. That's basically the only problem I have with this product.",
          date: "2025-03-04",
          template: false,
        },
      ],
    };

    const reviewsModel = new JSONModel(userReviews);

    const businessData = {
      plannedExpenses: 1200000,
      expenses: 1500000,
      expensesCritical: 1300000,
      expenseGood: 1000000,
      budget: 1900000,
      resourceCosts: 0,
      storageCosts: 0,
      productionCosts: 0,
      marketingCosts: 0,
      expectedProductionTime: 8,
      currentProductionTime: 6,
      timeMeasure: "hrs",
      productionTimeComparisonCriticality: "Good",
      shareOwnProduction: 70,
      year: 2025,
      temperatureUnit: "°F",
      currency: "USD",
      fillLevel: {
        threshold: 20,
        measure: "gal",
        valueBegin: "30",
        valueEnd: "5",
        timeBegin: "Aug",
        timeEnd: "Nov",
        color: {
          above: "Good",
          below: "Error",
        },
        timeSeries: [
          {
            time: 0,
            level: 30,
          },
          {
            time: 1,
            level: 49,
          },
          {
            time: 2,
            level: 28,
          },
          {
            time: 2.5,
            level: 11,
          },
          {
            time: 3,
            level: 5,
          },
        ],
      },
    };

    const businessModel = new JSONModel(businessData);

    const news = {
      News: [
        {
          content: "The best ice cream I've had in years!",
          subheader: "Early Adopter of the ice cream machine",
          date: "2025-12-07T09:42:32.910Z",
          image: "images/ice-cream.jpg",
        },
        {
          content: "Your first ice cream? Don't worry. There are plenty of recipes available.",
          subheader: "Find your favorite recipe",
          date: "2025-12-06T00:00:00.000Z",
          image: "images/penguins.jpg",
          state: "Loading",
        },
      ],
    };

    const newsModel = new JSONModel(news);

    this.setModel(newsModel, "news");
    this.setModel(businessModel, "business");
    this.setModel(reviewsModel, "reviews");
    this.setModel(processModel, "process");

    const Model = new JSONModel({
      data: [
        { Month: "May", Current: 140000000, Previous: 60000000 },
        { Month: "June", Current: 70000000, Previous: 220000000 },
        { Month: "July", Current: 95000000, Previous: 120000000 },
        { Month: "August", Current: 210000000, Previous: 75000000 },
      ],
    });

    this.setModel(Model, "chart");

    const ChartFormattered = ChartFormatter.getInstance();
    Format.numericFormatter(ChartFormattered as unknown as () => void);

    let formatPattern = ChartFormatter.DefaultPattern;

    const VizFrame = this.getControlById<VizFrame>("idVizFrame");

    VizFrame.setVizProperties({
      plotArea: {
        dataLabel: {
          formatString: formatPattern.SHORTFLOAT_MFD2,
          visible: true,
        },
        gap: {
          visible: false,
        },
      },
      valueAxis: {
        label: {
          formatString: formatPattern.SHORTFLOAT,
          visible: true,
        },
        title: {
          visible: false,
        },
      },
      categoryAxis: {
        title: {
          visible: false,
        },
      },
      title: {
        text: "Net Value",
      },
    });
  }

  override onAfterRendering(): void {}

  public getProgress(Nodes: ProcessFlowNode[]): string {
    if (!Nodes || Nodes.length === 0) {
      return "0";
    }
    let Sum = 0;
    for (let i = 0; i < Nodes.length; i++) {
      if (Nodes[i].state === "Positive") {
        Sum += 1;
      }
    }
    let Percent = (Sum / Nodes.length) * 100;
    return Percent.toFixed(0);
  }

  public getEntityCount(userReviews: UserReview[]): string {
    if (!userReviews || userReviews.length === 0) {
      return "0";
    }
    return userReviews.length.toString();
  }

  public formatNumber(value: number): string {
    let FloatNum = NumberFormat.getFloatInstance({
      style: "short",
      decimals: 1,
    });
    return FloatNum.format(value);
  }

  public formatMessage = formatMessage;
}
