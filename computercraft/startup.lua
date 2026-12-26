while true do
    local ok, err = pcall(function()
        shell.run("energy_web.lua")
    end)
    if not ok then
        print("energy_web crashed: " .. tostring(err))
    end
    sleep(5)
end
