
export class User {
    public userId !: number;
    public firstName !: string;
    public middleName !: string;
    public lastName !: string;
    public birthday !: string | Date;
    //public avatarImage !: string;
    public email !: string;
    public password !: string;
    public tpStatus !: Category;
    public entryDate!: string;
    public roles: Role[] = [];
    //create user
    public role!: number;
}

export class UserDto {
    public userId!: number;
    public fullName!: string;
    public email!: string;
    public firstName!: string;
    public middleName!: string;
    public lastName!: string;
    public birthday!: string;
    public roleName!: string;
}

export class Category {
    public categoryId !: number;
    public description !: string;
    public value1 !: string;
    public value2 !: string;
    public parentCategoryId !: number;
}

export class CategoryDto {
    public categoryId !: number;
    public description !: string;
    public value1 !: string;
    public value2 !: string;
}


export class NewUserDto {
    public firstName!: string;
    public middleName!: string;
    public lastName!: string;
    public birthday!: string;
    public password!: string;
    public email!: string;
    public roles: Role[] = [];
}


export class Role {
    public roleId!: number;
    public name!: string;
    public description: string = '';
    constructor(roleId: number, name: string, description: string) {
        this.roleId = roleId;
        this.name = name;
        this.description = description;
    }
}

export class UserRole {
    public userRoleId!: number;
    public userId!: number;
    public roleId!: number;
}

export class Token {
    constructor(
        public jwt: string
    ) { }
}