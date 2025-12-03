import React from "react";
import { Button } from "@/components/ui/button";
import {
  IconUserCog,
  IconSettings2,
  IconHeart,
  IconBell,
  IconMailFilled,
} from "@tabler/icons-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@radix-ui/react-avatar";
import { Badge, badgeVariants } from "@/components/ui/badge";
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
    <div className="flex-row h-screen w-full justify-center p-50 flex-wrap">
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
        <div className="flex gap-5 flex-wrap">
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
          <DialogTrigger className="border p-1 rounded-sm w-fit">
            Open dialog
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Edit Profile</DialogTitle>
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
      <div className="flex gap-10 mt-5">
        <Card className="w-120 p-5">
          <Badge className="absolute left-155">Pro</Badge>
          <div>
            <h1 className="font-bold text-2xl">User Profile</h1>
            <p>Manage your account settings</p>
          </div>
          <div className="flex gap-2">
            <Avatar>
              <AvatarImage
                className="w-10 rounded-full"
                src="https://github.com/shadcn.png"
                alt="@shadcn"
              />
            </Avatar>
            <div>
              <h1 className="font-bold">John Doe</h1>
              <p className="text-stone-500">john@example.com</p>
            </div>
          </div>
          <Button>
            <IconUserCog></IconUserCog>
            View Profile
          </Button>
        </Card>
        <Card className="w-120 p-5">
          <Badge variant="destructive" className="absolute left-275">
            3 New
          </Badge>
          <div>
            <h1 className="font-bold text-2xl">Notifications</h1>
            <p>You have unread notifications</p>
          </div>
          <div className=" flex-col">
            <div className="flex gap-5 border-b-2 p-2 ">
              <IconBell></IconBell>
              <div>
                <h1>New message received</h1>
                <p>2 minutes ago</p>
              </div>
            </div>
            <div className="flex gap-5 mt-4 ">
              <IconHeart></IconHeart>
              <div>
                <h1>Someone liked your post</h1>
                <p>1 hour ago</p>
              </div>
            </div>
          </div>
          <Button variant="outline">View All</Button>
        </Card>
        <Card className="w-120 p-5">
          <div>
            <h1 className="font-bold">Settings</h1>
            <p>Configure your preferences</p>
          </div>
          <div className="flex-col">
            <h1>Username</h1>
            <Input placeholder="Username?" className="mb-5" />
            <h1>Password</h1>
            <Input type="password" placeholder="********" />
          </div>
          <Button>
            <IconSettings2></IconSettings2>Save Settings
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default page;
