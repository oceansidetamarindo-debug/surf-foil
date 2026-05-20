export function SurfForecastWidget() {
  return (
    <div className="wf-width-cont surf-fc-widget widget-centered mx-auto overflow-hidden bg-white text-brand-carbon">
      <div className="widget-container w-full overflow-x-auto">
        <div className="external-cont min-w-[520px] sm:min-w-0">
          <iframe 
            className="surf-fc-i w-full" 
            allowtransparency="true" 
            src="https://www.surf-forecast.com/breaks/Tamarindo/forecasts/widget/a" 
            scrolling="no" 
            frameBorder="0" 
            marginWidth={0} 
            marginHeight={0}
            title="Surf Forecast Tamarindo"
          />
          <div className="footer">
            <a className="logo" href="https://www.surf-forecast.com/" target="_blank" rel="noopener noreferrer">
              <img src="https://www.surf-forecast.com/images/widget.png" width={1} height={1} alt="Surf Forecast Logo" />
            </a>
            <div className="about text-xs leading-relaxed" id="cmt">
              More <a href="https://www.surf-forecast.com/breaks/Tamarindo" target="_blank" rel="noopener noreferrer">Detailed Surf Conditions &amp; Webcams for Tamarindo</a> <span className="whitespace-nowrap">at <a href="https://www.surf-forecast.com/" target="_blank" rel="noopener noreferrer">surf-forecast.com</a></span>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
