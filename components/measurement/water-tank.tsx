import FusionCharts from 'fusioncharts'
import Widgets from 'fusioncharts/fusioncharts.widgets'
import FusionTheme from 'fusioncharts/themes/fusioncharts.theme.fusion'
import ReactFC from 'react-fusioncharts'

ReactFC.fcRoot(FusionCharts, Widgets, FusionTheme)

const WaterTankGauge = ({ val }: { val: number }) => {
  const chartConfigs = {
    type: 'cylinder',
    dataFormat: 'json',
    dataSource: {
      chart: {
        lowerLimit: '0',
        upperLimit: '50',
        numberSuffix: ' mm',
        showValue: '0',
        chartBottomMargin: '50',
        cylinderFillAlpha: '00',
        cylinderPadding: '40',
        cylinderRadius: '30',
        showLimits: '1',
        borderAlpha: '0',
        showBorder: '0',
        plotFillAlpha: '0',
        valueFontColor: '#ffffff',
        valueFontSize: '14',
        valueFontBold: '1',
        use3DLighting: '0',
        theme: 'fusion',
        is2D: '1',
        cylFillColor: '#2fb6fa',
        canvasBgAlpha: '0',
        legendBgAlpha: '0',
        bgAlpha: '0',
      },
      value: val,
    },
  }

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div id="chart-container" className="scale-90">
        <ReactFC {...chartConfigs} />
      </div>
    </div>
  )
}

export default WaterTankGauge
