import React from "react";
import { Button } from "@/components/ui/button";
import { IconMailFilled } from "@tabler/icons-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const page = () => {
  return (
    <div className="flex-row h-screen w-full justify-center p-50">
      <CardHeader>
        <header className="text-center flex-row justify-center items-center  ">
          <h1 className="font-bold text-4xl">shadcn/ui Component Showcase</h1>

          <h2 className="text-gray-400">
            A collection of beautifully designed components built with Radix UI
            and Tailwind CSS
          </h2>
        </header>
      </CardHeader>
      <Card className="mt-10 flex ">
        <CardHeader>
          <h1 className="font-bold ">Buttons</h1>
          <p className=" text-gray-400">Different button variants and sizes</p>
        </CardHeader>
        <div className="flex gap-5">
          <Button className=" ml-6">Default</Button>
          <Button variant="secondary" className="">
            secondary
          </Button>
          <Button variant="destructive" className="">
            destructive
          </Button>
          <Button className=" " variant="outline">
            outline
          </Button>
          <Button className=" " variant="ghost">
            ghost
          </Button>
          <Button variant="link" className="">
            link
          </Button>{" "}
          <Button size="sm" className=" ">
            small
          </Button>{" "}
          <Button size="lg" className=" ">
            Large
          </Button>
          <Button className="bg-gray-400">Disabled</Button>
          <Button>
            <IconMailFilled></IconMailFilled>With Icon
          </Button>
        </div>
      </Card>
      <Card className="mt-5 p-4">
        <div>
          <h1 className="font-bold">Dialog</h1>
          <p className="text-gray-500">Modal dialogs for user interactions</p>
        </div>
        <Dialog>
          <DialogTrigger className="border p-1 rounded-2xl w-fit">
            Open dialog
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>Edit Profile</DialogHeader>
            <DialogDescription>
              Make changes to your profile here. Click save when youre done.
            </DialogDescription>
            <h1>Name</h1>
            <Input placeholder="Your Name?" />
            <h1>Email</h1>
            <Input placeholder="Your Email?" />
            <Button className="w-fit ">Save changes</Button>
          </DialogContent>
        </Dialog>
      </Card>
    </div>
  );
};
export default page;
