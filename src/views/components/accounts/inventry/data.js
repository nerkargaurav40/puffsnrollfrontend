import InputNumber from "rc-input-number";
import { Fragment } from "react";
import { Minus, Plus } from "react-feather";
import { Controller } from "react-hook-form";

export const orderColumns = (control) => [
  {
    name: "Order ID",
    reorder: true,
    sortable: true,
    maxWidth: "100px",
    selector: (row) => row.id,
  },
  {
    name: "product name",
    reorder: true,
    sortable: true,
    minWidth: "225px",
    selector: (row) => row.full_name,
  },
  {
    name: "Items",
    minWidth: "200px",
    selector: (row, index) => (
      <Controller
        control={control}
        name={``}
        render={({ field, fieldState }) => (
          <Fragment>
            <InputNumber
              value={field.value}
              upHandler={<Plus />}
              //   disabled={isDisabled}
              //   readOnly={isReadOnly}
              downHandler={<Minus />}
              id="controlled-number-input"
              onChange={(value) => field.onChange(value)}
            />
            {fieldState?.error && (
              <small className="text-danger">
                {fieldState?.error?.message}
              </small>
            )}
          </Fragment>
        )}
      />
    ),
  },
  {
    name: "item cost",
    reorder: true,
    sortable: true,
    minWidth: "250px",
    selector: (row) => row.post,
  },
  {
    name: "total cost",
    reorder: true,
    sortable: true,
    minWidth: "100px",
    selector: (row) => row.age,
  },
  {
    name: "Done Prod.",
    reorder: true,
    sortable: true,
    minWidth: "175px",
    selector: (row) => row.salary,
  },
];
