import React, { useEffect } from "react";
import { Input } from "./ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel } from "./ui/form";
import { z } from "zod";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "./ui/button";
import DateSelect from "./date-select";
import TimeSelect from "./time-select";
import { LatLng } from "@/types";
import AddressAutoCompleteInput from "./address-autocomplete.input";
import { format } from "date-fns";
import { MapPin, CalendarDays, Clock, Search } from "lucide-react";
import { Label } from "./ui/label"; // ✅ <-- Added this line

const FormSchema = z.object({
  address: z.string(),
  arrivingon: z.date({ required_error: "Date is required" }),
  gpscoords: z.object({ lat: z.number(), lng: z.number() }),
  arrivingtime: z.string({ required_error: "Time is required" }),
  leavingtime: z.string({ required_error: "Time is required" }),
});

function SearchForm({ onSearch }: { onSearch: (data: any) => void }) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: { leavingtime: "" },
  });

  const arrivingTime = useWatch({
    control: form.control,
    name: "arrivingtime",
  });

  useEffect(() => {
    if (arrivingTime) form.resetField("leavingtime");
  }, [arrivingTime, form]);

  function onSubmit(formData: z.infer<typeof FormSchema>) {
    const data = {
      ...formData,
      arrivingon: format(formData.arrivingon, "yyyy-MM-dd"),
    };
    onSearch(data);
  }

  const handleAddressSelect = (address: string, gpscoords: LatLng) => {
    form.setValue("address", address);
    form.setValue("gpscoords", gpscoords);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <Search className="w-8 h-8 text-purple-600" />
          Find Your Perfect Parking Spot
        </h2>
        <p className="text-gray-500">
          Search for available parking spaces in your area
        </p>
      </div>

      <div className="grid gap-6 mb-6">
        <div className="space-y-2">
          <Label className="text-gray-700 font-medium flex items-center gap-2">
            <MapPin className="w-5 h-5 text-purple-600" />
            Parking Location
          </Label>
          <AddressAutoCompleteInput
            onAddressSelect={handleAddressSelect}
            selectedAddress=""
            className="h-14 text-lg rounded-xl shadow-sm border-2 border-gray-200 hover:border-purple-300 focus:border-purple-500 transition-all"
          />
        </div>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {/* Arriving Date */}
          <FormField
            control={form.control}
            name="arrivingon"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-gray-700 font-medium flex items-center gap-2">
                  <CalendarDays className="w-5 h-5 text-blue-600" />
                  Arrival Date
                </FormLabel>
                <FormControl>
                  <DateSelect field={field} disableDates={true} />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Arriving Time */}
          <FormField
            control={form.control}
            name="arrivingtime"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-gray-700 font-medium flex items-center gap-2">
                  <Clock className="w-5 h-5 text-green-600" />
                  Arrival Time
                </FormLabel>
                <FormControl>
                  <TimeSelect
                    onChange={field.onChange}
                    defaultValue={field.value}
                    className="h-12 rounded-xl bg-white border-2 border-gray-200 hover:border-green-300 focus:border-green-500"
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Leaving Time */}
          <FormField
            control={form.control}
            name="leavingtime"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-gray-700 font-medium flex items-center gap-2">
                  <Clock className="w-5 h-5 text-orange-600" />
                  Departure Time
                </FormLabel>
                <FormControl>
                  <TimeSelect
                    disableTime={form.getValues("arrivingtime")}
                    onChange={field.onChange}
                    defaultValue={field.value}
                    className="h-12 rounded-xl bg-white border-2 border-gray-200 hover:border-orange-300 focus:border-orange-500"
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <div className="flex items-end">
            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl text-lg font-semibold shadow-lg transition-all transform hover:scale-[1.02]"
            >
              Search Parking
              <Search className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

export default SearchForm;
