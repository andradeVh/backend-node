local URL = "http://172.18.0.1:8080/api/energy"
local INTERVAL = 3
local cube = peripheral.wrap("right")
local name = cube and (peripheral.getName(cube) or "unknown") or "unknown"

while true do
  print("monitoring: " .. name .. " to destiny: " .. URL)

  if cube then
    local energy = cube.getEnergy()
    local capacity = cube.getMaxEnergy()
    local percentage = capacity > 0 and (energy / capacity) * 100 or 0
    local status = "OK"

    if percentage <= 5 then
      status = "CRITICAL"
    elseif percentage <= 20 then
      status = "LOW"
    elseif percentage >= 99 then
      status = "FULL"
    end

    local payload = textutils.serializeJSON({
      energy_fe = energy,
      capacity_fe = capacity,
      percentage = math.floor(percentage * 100 + 0.5) / 100,
      status = status,
    })

    local resp, err = http.post(URL, payload, { ["Content-Type"] = "application/json" })
    if resp then
      print("POST status: " .. tostring(resp.getResponseCode()))
      resp.close()
    else
      print("POST error: " .. tostring(err))
    end
  end

  sleep(INTERVAL)
end
